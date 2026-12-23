#!/usr/bin/env python3
"""Validate JSON catalogue records and manufacturer/groupset/component relationships offline."""
from functools import lru_cache
import json
import math
import re
from pathlib import Path
import sys
from urllib.parse import urlsplit

from jsonschema import Draft202012Validator, FormatChecker
from referencing import Registry, Resource

DATA = Path(__file__).resolve().parents[1] / "data"
KINDS = ("manufacturers", "groupsets", "components")


def approved_archived_document(manufacturer, document_url):
    """Allow the reviewed Campagnolo manuals; other archive URLs need review."""
    if manufacturer['id'] != 'campagnolo' or urlsplit(manufacturer['website_url']).hostname not in ('campagnolo.com', 'www.campagnolo.com'):
        return False
    url = urlsplit(document_url)
    # Original manufacturer publications reviewed for the Campagnolo coverage audit.
    # Exact hosts/paths only; page fragments are permitted, queries are not.
    reviewed = {
        'www.bikeschematics.com': {
            '/wp-content/uploads/schematics/Campagnolo/' + filename
            for filename in (
                'Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf',
                'Campagnolo%20Spare%20Parts%201999%20-%20Part%20B.pdf',
                'Campagnolo%20Spare%20Parts%202000%20-%20Part%20B.pdf',
                'Campagnolo%20Spare%20Parts%202001.pdf',
                'Campagnolo%20Spare%20Parts%202002.pdf',
                'Campagnolo%20Spare%20Parts%202008%20-%20Part%20A.pdf',
                'Campagnolo%20Spare%20Parts%202013%20-%20Part%20A.pdf',
            )
        },
        'www.starbike.com': {
            '/data-sheets/Campagnolo/2014/campagnolo-super-record-eps-2014-groupset-configuration-comparison.pdf',
        },
        'ebykr.com': {
            '/wp-content/uploads/2026/10/ebykr-campagnolo-catalogo-12-p17-scaled.webp',
            '/wp-content/uploads/2026/10/ebykr-campagnolo-catalogo-14-p06.webp',
        },
    }
    if url.scheme == 'https' and not url.query and url.path in reviewed.get(url.netloc, set()):
        return True
    # Original 1982 Olympic catalogue, reviewed as one exact archived PDF.
    if (url.scheme == 'https' and url.netloc == 'www.campyonly.com'
            and url.path == '/history/catalogs/1982_olympic_catalog.pdf' and not url.query):
        return True
    if url.scheme != 'https' or url.netloc not in ('www.disraeligears.co.uk', 'disraeligears.co.uk') or url.query:
        return False
    match = re.fullmatch(r'/site/campagnolo_spare_parts_catalogue_-_(1994_product_range|1997)_page_([1-9][0-9]?)\.html', url.path)
    if match:
        return int(match[2]) <= {'1994_product_range': 58, '1997': 88}[match[1]]
    # Reviewed original Campagnolo brochures, not arbitrary archive commentary.
    brochures = {
        'catalogue_n_18_bis_april_1985_version_page': 56,
        'chorus_july_1987_version_scan': 14,
        'croce_daune_november_1987_version_scan': 12,
        'athena_scan': 10,
    }
    match = re.fullmatch(r'/site/campagnolo_-_(.+)_([1-9][0-9]?)\.html', url.path)
    return bool(match and match[1] in brochures and int(match[2]) <= brochures[match[1]])


def crank_bcd_errors(component):
    """BCD is optional; validate supplied measurements even without a weight."""
    if component['type'] != 'crankset':
        return []
    specs = component.get('specifications', {})
    single = specs.get('bolt_circle_diameter_mm')
    multiple = specs.get('bolt_circle_diameters_mm')
    positive = lambda value: type(value) in (int, float) and math.isfinite(value) and value > 0
    errors = []
    if single is not None and not positive(single):
        errors.append('bolt_circle_diameter_mm must be a positive number or null')
    if multiple is not None and (not isinstance(multiple, list) or len(multiple) < 2
            or not all(positive(value) for value in multiple)
            or len(set(multiple)) != len(multiple)):
        errors.append('bolt_circle_diameters_mm must contain at least two distinct positive numbers or be null')
    if single is not None and multiple is not None:
        errors.append('use either a single BCD or multiple BCDs, not both')
    return errors


def crankset_identity_errors(components):
    """Gearing options share a model; distinct physical variants may stay separate."""
    physical_fields = (
        'crank_length_mm', 'chainring_shape', 'chainline_mm', 'q_factor_mm',
        'bolt_circle_diameter_mm', 'bolt_circle_diameters_mm', 'chainring_mount',
        'bottom_bracket_interface', 'front_speeds', 'includes_power_meter',
        'includes_chain_guard',
    )
    models = {}
    errors = []
    for component in components:
        if component['type'] != 'crankset':
            continue
        key = (component['manufacturer_id'], component['model_number'].casefold())
        specs = component.get('specifications', {})
        for previous in models.get(key, []):
            other = previous.get('specifications', {})
            # Missing metadata, different weights, sources and option inventories
            # do not establish a physically different component.
            distinct = any(specs.get(field) is not None and other.get(field) is not None
                           and specs[field] != other[field] for field in physical_fields)
            if not distinct:
                errors.append(f"components/{component['id']}: combine crankset chainring options "
                              f"with {previous['id']} in one model record using "
                              "available_chainring_combinations; separate records require "
                              "a documented physical variant")
        models.setdefault(key, []).append(component)
    return errors


def weight_configuration_errors(component):
    """Check declared weight configurations; source truth still needs review."""
    if component['weight_g'] is None:
        return []
    specs = component.get('specifications', {})
    kind = component['type']
    errors = []

    def positive(value):
        return type(value) in (int, float) and value > 0

    def teeth(values):
        return isinstance(values, list) and bool(values) and all(type(v) is int and v > 0 for v in values)

    per_lever_method = 'Twice manufacturer per-lever weight'
    if specs.get('weight_method') == per_lever_method or 'per_lever_weight_g' in specs:
        if kind != 'shifters' or specs.get('weight_basis') != 'Pair':
            errors.append('a doubled each/per-lever weight requires a shifter Pair')
        if specs.get('weight_method') != per_lever_method:
            errors.append('a doubled shifter weight must identify weight_method: Twice manufacturer per-lever weight')
        per_lever = specs.get('per_lever_weight_g')
        if not positive(per_lever) or not math.isfinite(per_lever):
            errors.append('a doubled shifter pair requires a positive finite per_lever_weight_g')
        elif not math.isclose(component['weight_g'], 2 * per_lever, rel_tol=0, abs_tol=1e-9):
            errors.append('the shifter pair weight must equal twice its explicit each/per-lever reference')

    side_weights = ('left_weight_g', 'right_weight_g')
    pair_sum = 'Sum of manufacturer side weights'
    if specs.get('weight_method') == pair_sum or any(field in specs for field in side_weights):
        if kind != 'shifters' or specs.get('weight_basis') != 'Pair':
            errors.append('calculated side-weight totals require a shifter Pair')
        if specs.get('weight_method') != pair_sum:
            errors.append('calculated shifter pair weights must identify weight_method: Sum of manufacturer side weights')
        for side in ('left', 'right'):
            model = specs.get(f'{side}_model')
            if not isinstance(model, str) or not model.strip():
                errors.append(f'a calculated shifter pair requires its {side}_model')
        if specs.get('left_model') == specs.get('right_model'):
            errors.append('a sum of separate side weights requires distinct left and right model references')
        if not all(positive(specs.get(field)) and math.isfinite(specs[field]) for field in side_weights):
            errors.append('a calculated shifter pair requires positive left_weight_g and right_weight_g')
        elif not math.isclose(component['weight_g'], sum(specs[field] for field in side_weights), rel_tol=0, abs_tol=1e-9):
            errors.append('the shifter pair weight must equal the left and right reference weights added together')

    if kind == 'crankset':
        if not positive(specs.get('crank_length_mm')):
            errors.append('a crankset weight requires its reference crank_length_mm')
        if not teeth(specs.get('chainrings_teeth')):
            errors.append('a crankset weight requires its reference chainrings_teeth')
        elif specs.get('front_speeds') is not None and specs['front_speeds'] != len(specs['chainrings_teeth']):
            errors.append('crankset chainrings_teeth must identify every chainring in front_speeds')
        if specs.get('includes_bottom_bracket') is not False:
            errors.append('a crankset weight requires includes_bottom_bracket: false')
    elif kind == 'bottom-bracket':
        interface = specs.get('interface')
        if not isinstance(interface, str) or not interface.strip():
            errors.append('a bottom-bracket weight requires an identified interface')
        elif interface.casefold().replace('-', ' ').startswith('square taper') and not positive(specs.get('spindle_length_mm')):
            errors.append('a square-taper bottom-bracket weight requires the weighed spindle_length_mm')
    elif kind in ('shifters', 'brake-levers'):
        single = (kind == 'shifters' and specs.get('weight_basis') == 'Single'
                  and specs.get('control_side') == 'Right' and type(specs.get('front_speeds')) is int
                  and specs.get('front_speeds') == 1 and type(specs.get('rear_speeds')) is int
                  and specs['rear_speeds'] >= 2)
        if specs.get('weight_basis') != 'Pair' and not single:
            errors.append('a shifter weight requires Pair or an explicitly configured Single right-hand 1× control'
                          if kind == 'shifters' else 'a brake-lever weight requires weight_basis: Pair')
    elif kind == 'brake-calipers':
        if specs.get('weight_basis') not in ('Pair', 'Front', 'Rear'):
            errors.append('a brake-caliper weight requires weight_basis: Pair, Front or Rear')
        for field in ('includes_brake_pads', 'includes_mounting_bolts'):
            if specs.get(field) is not True:
                errors.append(f'a brake-caliper weight requires {field}: true')
    elif kind == 'disc-brake-caliper':
        if specs.get('weight_basis') not in ('Front', 'Rear', 'Pair'):
            errors.append('a disc-caliper weight requires a Front, Rear or Pair reference; an unpositioned Single remains unknown')
        for field in ('includes_brake_pads', 'includes_mounting_bolts'):
            if specs.get(field) is not True:
                errors.append(f'a disc-caliper weight requires {field}: true')
    elif kind == 'disc-brake-rotor':
        if type(specs.get('includes_mounting_hardware')) is not bool:
            errors.append('a rotor weight requires explicit includes_mounting_hardware: true or false')
    elif kind == 'disc-brake-system':
        for field in ('includes_brake_pads', 'includes_mounting_bolts'):
            if specs.get(field) is not True:
                errors.append(f'a hydraulic-system weight requires {field}: true')
        if specs.get('lever_side') not in ('Left', 'Right'):
            errors.append('a hydraulic-system weight requires its lever_side')
        if not isinstance(specs.get('hose_model'), str) or not specs['hose_model'].strip():
            errors.append('a hydraulic-system weight requires its hose_model')
        if not positive(specs.get('hose_length_mm')):
            errors.append('a hydraulic-system weight requires its hose_length_mm')
        for field in ('includes_rotor', 'includes_adapter', 'includes_fluid'):
            if type(specs.get(field)) is not bool:
                errors.append(f'a hydraulic-system weight requires explicit {field}')
        if specs.get('includes_rotor') is True:
            if not isinstance(specs.get('rotor_model'), str) or not specs['rotor_model'].strip():
                errors.append('a rotor-inclusive system weight requires its rotor_model')
            if not positive(specs.get('rotor_diameter_mm')):
                errors.append('a rotor-inclusive system weight requires its rotor_diameter_mm')
            if type(specs.get('includes_rotor_mounting_hardware')) is not bool:
                errors.append('a rotor-inclusive system weight requires explicit includes_rotor_mounting_hardware')
    elif kind == 'front-derailleur':
        if specs.get('mount') not in ('Braze-on', 'Clamp', 'Direct mount'):
            errors.append('a front-derailleur weight requires mount: Braze-on, Clamp or Direct mount')
        elif specs['mount'] == 'Clamp':
            size = specs.get('clamp_diameter_mm')
            band = specs.get('clamp_diameter_range_mm')
            valid_band = isinstance(band, list) and len(band) == 2 and all(positive(v) for v in band) and band[0] < band[1]
            if not (positive(size) or valid_band):
                errors.append('a clamp-mounted front-derailleur weight requires its clamp diameter or actual band range')
            if size is not None and band is not None:
                errors.append('identify one weighed clamp size or band range, not conflicting alternatives')
    elif kind == 'cassette':
        count = specs.get('rear_speeds')
        if type(count) is not int or count < 2:
            errors.append('a cassette weight requires its sprocket count in rear_speeds')
        sequence = specs.get('sprockets_teeth')
        span = specs.get('sprocket_range')
        match = re.fullmatch(r'([1-9][0-9]*)[–-]([1-9][0-9]*)T', span) if isinstance(span, str) else None
        valid_span = match is not None and int(match[1]) < int(match[2])
        valid_sequence = teeth(sequence) and len(sequence) >= 2 and sequence == sorted(set(sequence))
        if not (valid_span or valid_sequence):
            errors.append('a cassette weight requires its reference sprocket_range or sprockets_teeth')
        if sequence is not None and (not valid_sequence or len(sequence) != count):
            errors.append('cassette sprockets_teeth must be increasing tooth counts matching rear_speeds')
        if span is not None and not valid_span:
            errors.append('cassette sprocket_range must be an increasing range such as 11–28T')
        if valid_sequence and valid_span and (sequence[0], sequence[-1]) != (int(match[1]), int(match[2])):
            errors.append('cassette tooth sequence and range must agree')
    return errors


def unique_keys(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate JSON key: {key}")
        result[key] = value
    return result


def read_json(path):
    def reject_constant(value):
        raise ValueError(f"Non-JSON numeric constant: {value}")
    return json.loads(path.read_text(), object_pairs_hook=unique_keys, parse_constant=reject_constant)


@lru_cache
def validator():
    schemas = [read_json(path) for path in sorted((DATA / "schemas").glob("*.schema.json"))]
    for schema in schemas:
        Draft202012Validator.check_schema(schema)
    registry = Registry().with_resources((schema["$id"], Resource.from_contents(schema)) for schema in schemas)
    catalogue = next(schema for schema in schemas if schema["$id"].endswith("/catalogue.schema.json"))
    return Draft202012Validator(catalogue, registry=registry, format_checker=FormatChecker())


def validate_catalogue(catalogue):
    failures = [f"{'/'.join(map(str, error.absolute_path)) or 'catalogue'}: {error.message}" for error in validator().iter_errors(catalogue)]
    if failures:
        return failures
    indices = {}
    ids = set()
    for kind in KINDS:
        indices[kind] = {}
        slugs = set()
        for record in catalogue[kind]:
            identifier = record["id"]
            if identifier in ids:
                failures.append(f"{kind}/{identifier}: duplicate catalogue ID")
            ids.add(identifier)
            indices[kind][identifier] = record
            scope = (record.get("manufacturer_id"), record["slug"])
            if scope in slugs:
                failures.append(f"{kind}/{identifier}: duplicate slug within its manufacturer")
            slugs.add(scope)
            urls = [source["url"] for source in record["sources"]]
            for reference in record.get('position_weights', {}).values():
                urls.extend(source['url'] for source in reference['sources'])
            if kind == "manufacturers":
                urls.append(record["website_url"])
            if kind == "components" and record["technical_document"] is not None:
                urls.append(record["technical_document"]["url"])
            for source_url in urls:
                try:
                    url = urlsplit(source_url)
                    valid = url.scheme in ("http", "https") and url.hostname and not url.username and not url.password and not any(c.isspace() for c in source_url)
                except ValueError:
                    valid = False
                if not valid:
                    failures.append(f"{kind}/{identifier}: source must be an HTTP(S) URL without credentials")
    if failures:
        return failures
    # Merged records reserve their previous IDs and manufacturer-scoped slugs.
    component_slugs = {(c['manufacturer_id'], c['slug']) for c in catalogue['components']}
    caliper_models = {}
    for component in catalogue['components']:
        if component['type'] == 'brake-calipers':
            key = (component['manufacturer_id'], component['model_number'])
            caliper_models.setdefault(key, []).append(component)
    for key, records in caliper_models.items():
        if len(records) > 1 and any(c.get('specifications', {}).get('weight_basis') in ('Front', 'Rear') for c in records):
            failures.append(f'brake-calipers/{key[1]}: combine front and rear references in one model record using position_weights')
    failures.extend(crankset_identity_errors(catalogue['components']))
    for component in catalogue['components']:
        for alias in component.get('aliases', []):
            if alias['id'] in ids:
                failures.append(f"components/{component['id']}: alias ID conflicts with a catalogue ID or alias")
            ids.add(alias['id'])
            scope = (component['manufacturer_id'], alias['slug'])
            if scope in component_slugs:
                failures.append(f"components/{component['id']}: alias slug conflicts within its manufacturer")
            component_slugs.add(scope)
    for kind in ("groupsets", "components"):
        for record in catalogue[kind]:
            if record["manufacturer_id"] not in indices["manufacturers"]:
                failures.append(f"{kind}/{record['id']}: unknown manufacturer_id")
    for component in catalogue["components"]:
        failures.extend(f"components/{component['id']}: {error}" for error in crank_bcd_errors(component))
        failures.extend(f"components/{component['id']}: {error}" for error in weight_configuration_errors(component))
        if component['type'] == 'rear-derailleur':
            specs = component['specifications']
            smallest = specs['minimum_sprocket_teeth']
            largest = specs['maximum_sprocket_teeth']
            if smallest is not None and largest is not None and smallest > largest:
                failures.append(f"components/{component['id']}: smallest sprocket must not exceed largest sprocket")
        manufacturer = indices["manufacturers"].get(component["manufacturer_id"])
        if manufacturer and component["technical_document"] is not None:
            official_host = urlsplit(manufacturer["website_url"]).hostname
            if official_host.startswith("www."):
                official_host = official_host[4:]
            document_host = urlsplit(component["technical_document"]["url"]).hostname
            official_document = document_host and (document_host == official_host or document_host.endswith("." + official_host))
            if not official_document and not approved_archived_document(manufacturer, component['technical_document']['url']):
                failures.append(f"components/{component['id']}: technical_document must be on the manufacturer's website, a subdomain, or an explicitly approved archived manufacturer document")
        for group_id in component["groupset_ids"]:
            group = indices["groupsets"].get(group_id)
            if group is None:
                failures.append(f"components/{component['id']}: unknown groupset_id {group_id}")
            elif group["manufacturer_id"] != component["manufacturer_id"]:
                failures.append(f"components/{component['id']}: groupset manufacturer does not match component manufacturer")
    return failures


def load_catalogue(root=DATA):
    catalogue = {kind: [] for kind in KINDS}
    failures = []
    for kind in KINDS:
        folder = root / kind
        if not folder.is_dir():
            failures.append(f"Missing record directory: {kind}")
            continue
        for path in sorted(folder.iterdir()):
            if path.name.startswith("."):
                continue
            if not path.is_file() or path.suffix != ".json":
                failures.append(f"{kind}/{path.name}: expected a flat directory of JSON record files")
                continue
            try:
                record = read_json(path)
                if not isinstance(record, dict) or record.get("id") != path.stem:
                    failures.append(f"{kind}/{path.name}: filename must match the record ID")
                catalogue[kind].append(record)
            except (OSError, ValueError) as error:
                failures.append(f"{kind}/{path.name}: {error}")
    return catalogue, failures


def main():
    catalogue, failures = load_catalogue()
    failures.extend(validate_catalogue(catalogue))
    if failures:
        print("\n".join(failures), file=sys.stderr)
        return 1
    counts = ", ".join(f"{len(catalogue[kind])} {kind}" for kind in KINDS)
    print(f"Catalogue schemas and relationships passed: {counts}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
