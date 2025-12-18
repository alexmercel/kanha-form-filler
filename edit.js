document.addEventListener('DOMContentLoaded', function() {
    const touristsDiv = document.getElementById('tourists');
    const addTouristBtn = document.getElementById('addTourist');
    const saveDataBtn = document.getElementById('saveData');
    let originalData = [];

    // Load data from chrome.storage
    chrome.storage.local.get(['touristData'], function(result) {
        let data = result.touristData || [];
        if (data.length === 0) {
            // Load from data.json if storage is empty
            fetch(chrome.runtime.getURL('data.json'))
                .then(response => response.json())
                .then(json => {
                    data = json;
                    originalData = [...data];
                    chrome.storage.local.set({touristData: data}, function() {
                        renderTourists(data.slice(1));
                    });
                });
        } else {
            originalData = [...data];
            renderTourists(data.slice(1));
        }
    });

    function renderTourists(data) {
        touristsDiv.innerHTML = '';
        data.forEach((tourist, index) => {
            const div = document.createElement('div');
            div.className = 'tourist';
            div.innerHTML = `
                <h3>Tourist ${index + 1}</h3>
                <div class="form-row">
                    <div class="form-group">
                        <label>Name:</label>
                        <input type="text" placeholder="Full Name" value="${tourist.name || ''}">
                    </div>
                    <div class="form-group">
                        <label>Gender:</label>
                        <select>
                            <option value="M" ${tourist.gender === 'M' ? 'selected' : ''}>Male</option>
                            <option value="F" ${tourist.gender === 'F' ? 'selected' : ''}>Female</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Age:</label>
                        <input type="number" placeholder="Age" value="${tourist.age || ''}">
                    </div>
                    <div class="form-group">
                        <label>Father's Name:</label>
                        <input type="text" placeholder="Father's Full Name" value="${tourist.fatherName || ''}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Nationality:</label>
                        <select>
                            <option value="0">Select</option>
                            <option value="af" ${tourist.nationality === 'af' ? 'selected' : ''}>Afghanistan</option>
                            <option value="ax" ${tourist.nationality === 'ax' ? 'selected' : ''}>Aland Islands</option>
                            <option value="al" ${tourist.nationality === 'al' ? 'selected' : ''}>Albania</option>
                            <option value="dz" ${tourist.nationality === 'dz' ? 'selected' : ''}>Algeria</option>
                            <option value="as" ${tourist.nationality === 'as' ? 'selected' : ''}>American Samoa</option>
                            <option value="ad" ${tourist.nationality === 'ad' ? 'selected' : ''}>Andorra</option>
                            <option value="ao" ${tourist.nationality === 'ao' ? 'selected' : ''}>Angola</option>
                            <option value="ai" ${tourist.nationality === 'ai' ? 'selected' : ''}>Anguilla</option>
                            <option value="aq" ${tourist.nationality === 'aq' ? 'selected' : ''}>Antarctica</option>
                            <option value="ag" ${tourist.nationality === 'ag' ? 'selected' : ''}>Antigua and Barbuda</option>
                            <option value="ar" ${tourist.nationality === 'ar' ? 'selected' : ''}>Argentina</option>
                            <option value="am" ${tourist.nationality === 'am' ? 'selected' : ''}>Armenia</option>
                            <option value="aw" ${tourist.nationality === 'aw' ? 'selected' : ''}>Aruba</option>
                            <option value="au" ${tourist.nationality === 'au' ? 'selected' : ''}>Australia</option>
                            <option value="at" ${tourist.nationality === 'at' ? 'selected' : ''}>Austria</option>
                            <option value="az" ${tourist.nationality === 'az' ? 'selected' : ''}>Azerbaijan</option>
                            <option value="bs" ${tourist.nationality === 'bs' ? 'selected' : ''}>Bahamas</option>
                            <option value="bh" ${tourist.nationality === 'bh' ? 'selected' : ''}>Bahrain</option>
                            <option value="bd" ${tourist.nationality === 'bd' ? 'selected' : ''}>Bangladesh</option>
                            <option value="bb" ${tourist.nationality === 'bb' ? 'selected' : ''}>Barbados</option>
                            <option value="by" ${tourist.nationality === 'by' ? 'selected' : ''}>Belarus</option>
                            <option value="be" ${tourist.nationality === 'be' ? 'selected' : ''}>Belgium</option>
                            <option value="bz" ${tourist.nationality === 'bz' ? 'selected' : ''}>Belize</option>
                            <option value="bj" ${tourist.nationality === 'bj' ? 'selected' : ''}>Benin</option>
                            <option value="bm" ${tourist.nationality === 'bm' ? 'selected' : ''}>Bermuda</option>
                            <option value="bt" ${tourist.nationality === 'bt' ? 'selected' : ''}>Bhutan</option>
                            <option value="bo" ${tourist.nationality === 'bo' ? 'selected' : ''}>Bolivia</option>
                            <option value="ba" ${tourist.nationality === 'ba' ? 'selected' : ''}>Bosnia and Herzegovina</option>
                            <option value="bw" ${tourist.nationality === 'bw' ? 'selected' : ''}>Botswana</option>
                            <option value="bv" ${tourist.nationality === 'bv' ? 'selected' : ''}>Bouvet Island</option>
                            <option value="br" ${tourist.nationality === 'br' ? 'selected' : ''}>Brazil</option>
                            <option value="io" ${tourist.nationality === 'io' ? 'selected' : ''}>British Indian Ocean Territory</option>
                            <option value="vg" ${tourist.nationality === 'vg' ? 'selected' : ''}>British Virgin Islands</option>
                            <option value="bn" ${tourist.nationality === 'bn' ? 'selected' : ''}>Brunei</option>
                            <option value="bg" ${tourist.nationality === 'bg' ? 'selected' : ''}>Bulgaria</option>
                            <option value="bf" ${tourist.nationality === 'bf' ? 'selected' : ''}>Burkina Faso</option>
                            <option value="bi" ${tourist.nationality === 'bi' ? 'selected' : ''}>Burundi</option>
                            <option value="kh" ${tourist.nationality === 'kh' ? 'selected' : ''}>Cambodia</option>
                            <option value="cm" ${tourist.nationality === 'cm' ? 'selected' : ''}>Cameroon</option>
                            <option value="ca" ${tourist.nationality === 'ca' ? 'selected' : ''}>Canada</option>
                            <option value="cv" ${tourist.nationality === 'cv' ? 'selected' : ''}>Cape Verde</option>
                            <option value="ky" ${tourist.nationality === 'ky' ? 'selected' : ''}>Cayman Islands</option>
                            <option value="cf" ${tourist.nationality === 'cf' ? 'selected' : ''}>Central African Republic</option>
                            <option value="td" ${tourist.nationality === 'td' ? 'selected' : ''}>Chad</option>
                            <option value="cl" ${tourist.nationality === 'cl' ? 'selected' : ''}>Chile</option>
                            <option value="cn" ${tourist.nationality === 'cn' ? 'selected' : ''}>China</option>
                            <option value="cx" ${tourist.nationality === 'cx' ? 'selected' : ''}>Christmas Island</option>
                            <option value="cc" ${tourist.nationality === 'cc' ? 'selected' : ''}>Cocos (Keeling) Islands</option>
                            <option value="co" ${tourist.nationality === 'co' ? 'selected' : ''}>Colombia</option>
                            <option value="km" ${tourist.nationality === 'km' ? 'selected' : ''}>Comoros</option>
                            <option value="cg" ${tourist.nationality === 'cg' ? 'selected' : ''}>Congo</option>
                            <option value="ck" ${tourist.nationality === 'ck' ? 'selected' : ''}>Cook Islands</option>
                            <option value="cr" ${tourist.nationality === 'cr' ? 'selected' : ''}>Costa Rica</option>
                            <option value="hr" ${tourist.nationality === 'hr' ? 'selected' : ''}>Croatia</option>
                            <option value="cy" ${tourist.nationality === 'cy' ? 'selected' : ''}>Cyprus</option>
                            <option value="cz" ${tourist.nationality === 'cz' ? 'selected' : ''}>Czech Republic</option>
                            <option value="cd" ${tourist.nationality === 'cd' ? 'selected' : ''}>Democratic Republic of Congo</option>
                            <option value="dk" ${tourist.nationality === 'dk' ? 'selected' : ''}>Denmark</option>
                            <option value="xx" ${tourist.nationality === 'xx' ? 'selected' : ''}>Disputed Territory</option>
                            <option value="dj" ${tourist.nationality === 'dj' ? 'selected' : ''}>Djibouti</option>
                            <option value="dm" ${tourist.nationality === 'dm' ? 'selected' : ''}>Dominica</option>
                            <option value="do" ${tourist.nationality === 'do' ? 'selected' : ''}>Dominican Republic</option>
                            <option value="tl" ${tourist.nationality === 'tl' ? 'selected' : ''}>East Timor</option>
                            <option value="ec" ${tourist.nationality === 'ec' ? 'selected' : ''}>Ecuador</option>
                            <option value="eg" ${tourist.nationality === 'eg' ? 'selected' : ''}>Egypt</option>
                            <option value="sv" ${tourist.nationality === 'sv' ? 'selected' : ''}>El Salvador</option>
                            <option value="gq" ${tourist.nationality === 'gq' ? 'selected' : ''}>Equatorial Guinea</option>
                            <option value="er" ${tourist.nationality === 'er' ? 'selected' : ''}>Eritrea</option>
                            <option value="ee" ${tourist.nationality === 'ee' ? 'selected' : ''}>Estonia</option>
                            <option value="et" ${tourist.nationality === 'et' ? 'selected' : ''}>Ethiopia</option>
                            <option value="fk" ${tourist.nationality === 'fk' ? 'selected' : ''}>Falkland Islands</option>
                            <option value="fo" ${tourist.nationality === 'fo' ? 'selected' : ''}>Faroe Islands</option>
                            <option value="fm" ${tourist.nationality === 'fm' ? 'selected' : ''}>Federated States of Micronesia</option>
                            <option value="fj" ${tourist.nationality === 'fj' ? 'selected' : ''}>Fiji</option>
                            <option value="fi" ${tourist.nationality === 'fi' ? 'selected' : ''}>Finland</option>
                            <option value="fr" ${tourist.nationality === 'fr' ? 'selected' : ''}>France</option>
                            <option value="gf" ${tourist.nationality === 'gf' ? 'selected' : ''}>French Guyana</option>
                            <option value="pf" ${tourist.nationality === 'pf' ? 'selected' : ''}>French Polynesia</option>
                            <option value="tf" ${tourist.nationality === 'tf' ? 'selected' : ''}>French Southern Territories</option>
                            <option value="ga" ${tourist.nationality === 'ga' ? 'selected' : ''}>Gabon</option>
                            <option value="gm" ${tourist.nationality === 'gm' ? 'selected' : ''}>Gambia</option>
                            <option value="ge" ${tourist.nationality === 'ge' ? 'selected' : ''}>Georgia</option>
                            <option value="de" ${tourist.nationality === 'de' ? 'selected' : ''}>Germany</option>
                            <option value="gh" ${tourist.nationality === 'gh' ? 'selected' : ''}>Ghana</option>
                            <option value="gi" ${tourist.nationality === 'gi' ? 'selected' : ''}>Gibraltar</option>
                            <option value="gr" ${tourist.nationality === 'gr' ? 'selected' : ''}>Greece</option>
                            <option value="gl" ${tourist.nationality === 'gl' ? 'selected' : ''}>Greenland</option>
                            <option value="gd" ${tourist.nationality === 'gd' ? 'selected' : ''}>Grenada</option>
                            <option value="gp" ${tourist.nationality === 'gp' ? 'selected' : ''}>Guadeloupe</option>
                            <option value="gu" ${tourist.nationality === 'gu' ? 'selected' : ''}>Guam</option>
                            <option value="gt" ${tourist.nationality === 'gt' ? 'selected' : ''}>Guatemala</option>
                            <option value="gn" ${tourist.nationality === 'gn' ? 'selected' : ''}>Guinea</option>
                            <option value="gw" ${tourist.nationality === 'gw' ? 'selected' : ''}>Guinea-Bissau</option>
                            <option value="gy" ${tourist.nationality === 'gy' ? 'selected' : ''}>Guyana</option>
                            <option value="ht" ${tourist.nationality === 'ht' ? 'selected' : ''}>Haiti</option>
                            <option value="hm" ${tourist.nationality === 'hm' ? 'selected' : ''}>Heard Island and Mcdonald Islands</option>
                            <option value="hn" ${tourist.nationality === 'hn' ? 'selected' : ''}>Honduras</option>
                            <option value="hk" ${tourist.nationality === 'hk' ? 'selected' : ''}>Hong Kong</option>
                            <option value="hu" ${tourist.nationality === 'hu' ? 'selected' : ''}>Hungary</option>
                            <option value="is" ${tourist.nationality === 'is' ? 'selected' : ''}>Iceland</option>
                            <option value="in" ${tourist.nationality === 'in' ? 'selected' : ''}>India</option>
                            <option value="id" ${tourist.nationality === 'id' ? 'selected' : ''}>Indonesia</option>
                            <option value="ir" ${tourist.nationality === 'ir' ? 'selected' : ''}>Iran</option>
                            <option value="iq" ${tourist.nationality === 'iq' ? 'selected' : ''}>Iraq</option>
                            <option value="xe" ${tourist.nationality === 'xe' ? 'selected' : ''}>Iraq-Saudi Arabia Neutral Zone</option>
                            <option value="ie" ${tourist.nationality === 'ie' ? 'selected' : ''}>Ireland</option>
                            <option value="il" ${tourist.nationality === 'il' ? 'selected' : ''}>Israel</option>
                            <option value="it" ${tourist.nationality === 'it' ? 'selected' : ''}>Italy</option>
                            <option value="ci" ${tourist.nationality === 'ci' ? 'selected' : ''}>Ivory Coast</option>
                            <option value="jm" ${tourist.nationality === 'jm' ? 'selected' : ''}>Jamaica</option>
                            <option value="jp" ${tourist.nationality === 'jp' ? 'selected' : ''}>Japan</option>
                            <option value="jo" ${tourist.nationality === 'jo' ? 'selected' : ''}>Jordan</option>
                            <option value="kz" ${tourist.nationality === 'kz' ? 'selected' : ''}>Kazakhstan</option>
                            <option value="ke" ${tourist.nationality === 'ke' ? 'selected' : ''}>Kenya</option>
                            <option value="ki" ${tourist.nationality === 'ki' ? 'selected' : ''}>Kiribati</option>
                            <option value="kw" ${tourist.nationality === 'kw' ? 'selected' : ''}>Kuwait</option>
                            <option value="kg" ${tourist.nationality === 'kg' ? 'selected' : ''}>Kyrgyzstan</option>
                            <option value="la" ${tourist.nationality === 'la' ? 'selected' : ''}>Laos</option>
                            <option value="lv" ${tourist.nationality === 'lv' ? 'selected' : ''}>Latvia</option>
                            <option value="lb" ${tourist.nationality === 'lb' ? 'selected' : ''}>Lebanon</option>
                            <option value="ls" ${tourist.nationality === 'ls' ? 'selected' : ''}>Lesotho</option>
                            <option value="lr" ${tourist.nationality === 'lr' ? 'selected' : ''}>Liberia</option>
                            <option value="ly" ${tourist.nationality === 'ly' ? 'selected' : ''}>Libya</option>
                            <option value="li" ${tourist.nationality === 'li' ? 'selected' : ''}>Liechtenstein</option>
                            <option value="lt" ${tourist.nationality === 'lt' ? 'selected' : ''}>Lithuania</option>
                            <option value="lu" ${tourist.nationality === 'lu' ? 'selected' : ''}>Luxembourg</option>
                            <option value="mo" ${tourist.nationality === 'mo' ? 'selected' : ''}>Macau</option>
                            <option value="mk" ${tourist.nationality === 'mk' ? 'selected' : ''}>Macedonia</option>
                            <option value="mg" ${tourist.nationality === 'mg' ? 'selected' : ''}>Madagascar</option>
                            <option value="mw" ${tourist.nationality === 'mw' ? 'selected' : ''}>Malawi</option>
                            <option value="my" ${tourist.nationality === 'my' ? 'selected' : ''}>Malaysia</option>
                            <option value="mv" ${tourist.nationality === 'mv' ? 'selected' : ''}>Maldives</option>
                            <option value="ml" ${tourist.nationality === 'ml' ? 'selected' : ''}>Mali</option>
                            <option value="mt" ${tourist.nationality === 'mt' ? 'selected' : ''}>Malta</option>
                            <option value="mh" ${tourist.nationality === 'mh' ? 'selected' : ''}>Marshall Islands</option>
                            <option value="mq" ${tourist.nationality === 'mq' ? 'selected' : ''}>Martinique</option>
                            <option value="mr" ${tourist.nationality === 'mr' ? 'selected' : ''}>Mauritania</option>
                            <option value="mu" ${tourist.nationality === 'mu' ? 'selected' : ''}>Mauritius</option>
                            <option value="yt" ${tourist.nationality === 'yt' ? 'selected' : ''}>Mayotte</option>
                            <option value="mx" ${tourist.nationality === 'mx' ? 'selected' : ''}>Mexico</option>
                            <option value="md" ${tourist.nationality === 'md' ? 'selected' : ''}>Moldova</option>
                            <option value="mc" ${tourist.nationality === 'mc' ? 'selected' : ''}>Monaco</option>
                            <option value="mn" ${tourist.nationality === 'mn' ? 'selected' : ''}>Mongolia</option>
                            <option value="ms" ${tourist.nationality === 'ms' ? 'selected' : ''}>Montserrat</option>
                            <option value="ma" ${tourist.nationality === 'ma' ? 'selected' : ''}>Morocco</option>
                            <option value="mz" ${tourist.nationality === 'mz' ? 'selected' : ''}>Mozambique</option>
                            <option value="mm" ${tourist.nationality === 'mm' ? 'selected' : ''}>Myanmar</option>
                            <option value="na" ${tourist.nationality === 'na' ? 'selected' : ''}>Namibia</option>
                            <option value="nr" ${tourist.nationality === 'nr' ? 'selected' : ''}>Nauru</option>
                            <option value="np" ${tourist.nationality === 'np' ? 'selected' : ''}>Nepal</option>
                            <option value="nl" ${tourist.nationality === 'nl' ? 'selected' : ''}>Netherlands</option>
                            <option value="an" ${tourist.nationality === 'an' ? 'selected' : ''}>Netherlands Antilles</option>
                            <option value="nc" ${tourist.nationality === 'nc' ? 'selected' : ''}>New Caledonia</option>
                            <option value="nz" ${tourist.nationality === 'nz' ? 'selected' : ''}>New Zealand</option>
                            <option value="ni" ${tourist.nationality === 'ni' ? 'selected' : ''}>Nicaragua</option>
                            <option value="ne" ${tourist.nationality === 'ne' ? 'selected' : ''}>Niger</option>
                            <option value="ng" ${tourist.nationality === 'ng' ? 'selected' : ''}>Nigeria</option>
                            <option value="nu" ${tourist.nationality === 'nu' ? 'selected' : ''}>Niue</option>
                            <option value="nf" ${tourist.nationality === 'nf' ? 'selected' : ''}>Norfolk Island</option>
                            <option value="kp" ${tourist.nationality === 'kp' ? 'selected' : ''}>North Korea</option>
                            <option value="mp" ${tourist.nationality === 'mp' ? 'selected' : ''}>Northern Mariana Islands</option>
                            <option value="no" ${tourist.nationality === 'no' ? 'selected' : ''}>Norway</option>
                            <option value="om" ${tourist.nationality === 'om' ? 'selected' : ''}>Oman</option>
                            <option value="pk" ${tourist.nationality === 'pk' ? 'selected' : ''}>Pakistan</option>
                            <option value="pw" ${tourist.nationality === 'pw' ? 'selected' : ''}>Palau</option>
                            <option value="ps" ${tourist.nationality === 'ps' ? 'selected' : ''}>Palestinian Occupied Territories</option>
                            <option value="pa" ${tourist.nationality === 'pa' ? 'selected' : ''}>Panama</option>
                            <option value="pg" ${tourist.nationality === 'pg' ? 'selected' : ''}>Papua New Guinea</option>
                            <option value="py" ${tourist.nationality === 'py' ? 'selected' : ''}>Paraguay</option>
                            <option value="pe" ${tourist.nationality === 'pe' ? 'selected' : ''}>Peru</option>
                            <option value="ph" ${tourist.nationality === 'ph' ? 'selected' : ''}>Philippines</option>
                            <option value="pn" ${tourist.nationality === 'pn' ? 'selected' : ''}>Pitcairn Islands</option>
                            <option value="pl" ${tourist.nationality === 'pl' ? 'selected' : ''}>Poland</option>
                            <option value="pt" ${tourist.nationality === 'pt' ? 'selected' : ''}>Portugal</option>
                            <option value="pr" ${tourist.nationality === 'pr' ? 'selected' : ''}>Puerto Rico</option>
                            <option value="qa" ${tourist.nationality === 'qa' ? 'selected' : ''}>Qatar</option>
                            <option value="re" ${tourist.nationality === 're' ? 'selected' : ''}>Reunion</option>
                            <option value="ro" ${tourist.nationality === 'ro' ? 'selected' : ''}>Romania</option>
                            <option value="ru" ${tourist.nationality === 'ru' ? 'selected' : ''}>Russia</option>
                            <option value="rw" ${tourist.nationality === 'rw' ? 'selected' : ''}>Rwanda</option>
                            <option value="sh" ${tourist.nationality === 'sh' ? 'selected' : ''}>Saint Helena and Dependencies</option>
                            <option value="kn" ${tourist.nationality === 'kn' ? 'selected' : ''}>Saint Kitts and Nevis</option>
                            <option value="lc" ${tourist.nationality === 'lc' ? 'selected' : ''}>Saint Lucia</option>
                            <option value="pm" ${tourist.nationality === 'pm' ? 'selected' : ''}>Saint Pierre and Miquelon</option>
                            <option value="vc" ${tourist.nationality === 'vc' ? 'selected' : ''}>Saint Vincent and the Grenadines</option>
                            <option value="ws" ${tourist.nationality === 'ws' ? 'selected' : ''}>Samoa</option>
                            <option value="sm" ${tourist.nationality === 'sm' ? 'selected' : ''}>San Marino</option>
                            <option value="st" ${tourist.nationality === 'st' ? 'selected' : ''}>Sao Tome and Principe</option>
                            <option value="sa" ${tourist.nationality === 'sa' ? 'selected' : ''}>Saudi Arabia</option>
                            <option value="sn" ${tourist.nationality === 'sn' ? 'selected' : ''}>Senegal</option>
                            <option value="cs" ${tourist.nationality === 'cs' ? 'selected' : ''}>Serbia and Montenegro</option>
                            <option value="sc" ${tourist.nationality === 'sc' ? 'selected' : ''}>Seychelles</option>
                            <option value="sl" ${tourist.nationality === 'sl' ? 'selected' : ''}>Sierra Leone</option>
                            <option value="sg" ${tourist.nationality === 'sg' ? 'selected' : ''}>Singapore</option>
                            <option value="sk" ${tourist.nationality === 'sk' ? 'selected' : ''}>Slovakia</option>
                            <option value="si" ${tourist.nationality === 'si' ? 'selected' : ''}>Slovenia</option>
                            <option value="sb" ${tourist.nationality === 'sb' ? 'selected' : ''}>Solomon Islands</option>
                            <option value="so" ${tourist.nationality === 'so' ? 'selected' : ''}>Somalia</option>
                            <option value="za" ${tourist.nationality === 'za' ? 'selected' : ''}>South Africa</option>
                            <option value="gs" ${tourist.nationality === 'gs' ? 'selected' : ''}>South Georgia and South Sandwich Islands</option>
                            <option value="kr" ${tourist.nationality === 'kr' ? 'selected' : ''}>South Korea</option>
                            <option value="es" ${tourist.nationality === 'es' ? 'selected' : ''}>Spain</option>
                            <option value="pi" ${tourist.nationality === 'pi' ? 'selected' : ''}>Spratly Islands</option>
                            <option value="lk" ${tourist.nationality === 'lk' ? 'selected' : ''}>Sri Lanka</option>
                            <option value="sr" ${tourist.nationality === 'sr' ? 'selected' : ''}>Suriname</option>
                            <option value="sj" ${tourist.nationality === 'sj' ? 'selected' : ''}>Svalbard and Jan Mayen</option>
                            <option value="sz" ${tourist.nationality === 'sz' ? 'selected' : ''}>Swaziland</option>
                            <option value="se" ${tourist.nationality === 'se' ? 'selected' : ''}>Sweden</option>
                            <option value="ch" ${tourist.nationality === 'ch' ? 'selected' : ''}>Switzerland</option>
                            <option value="sy" ${tourist.nationality === 'sy' ? 'selected' : ''}>Syria</option>
                            <option value="tw" ${tourist.nationality === 'tw' ? 'selected' : ''}>Taiwan</option>
                            <option value="tj" ${tourist.nationality === 'tj' ? 'selected' : ''}>Tajikistan</option>
                            <option value="tz" ${tourist.nationality === 'tz' ? 'selected' : ''}>Tanzania</option>
                            <option value="th" ${tourist.nationality === 'th' ? 'selected' : ''}>Thailand</option>
                            <option value="tg" ${tourist.nationality === 'tg' ? 'selected' : ''}>Togo</option>
                            <option value="tk" ${tourist.nationality === 'tk' ? 'selected' : ''}>Tokelau</option>
                            <option value="to" ${tourist.nationality === 'to' ? 'selected' : ''}>Tonga</option>
                            <option value="tt" ${tourist.nationality === 'tt' ? 'selected' : ''}>Trinidad and Tobago</option>
                            <option value="tn" ${tourist.nationality === 'tn' ? 'selected' : ''}>Tunisia</option>
                            <option value="tr" ${tourist.nationality === 'tr' ? 'selected' : ''}>Turkey</option>
                            <option value="tm" ${tourist.nationality === 'tm' ? 'selected' : ''}>Turkmenistan</option>
                            <option value="tc" ${tourist.nationality === 'tc' ? 'selected' : ''}>Turks And Caicos Islands</option>
                            <option value="tv" ${tourist.nationality === 'tv' ? 'selected' : ''}>Tuvalu</option>
                            <option value="ug" ${tourist.nationality === 'ug' ? 'selected' : ''}>Uganda</option>
                            <option value="ua" ${tourist.nationality === 'ua' ? 'selected' : ''}>Ukraine</option>
                            <option value="ae" ${tourist.nationality === 'ae' ? 'selected' : ''}>United Arab Emirates</option>
                            <option value="gb" ${tourist.nationality === 'gb' ? 'selected' : ''}>United Kingdom</option>
                            <option value="xd" ${tourist.nationality === 'xd' ? 'selected' : ''}>United Nations Neutral Zone</option>
                            <option value="us" ${tourist.nationality === 'us' ? 'selected' : ''}>United States</option>
                            <option value="um" ${tourist.nationality === 'um' ? 'selected' : ''}>United States Minor Outlying Islands</option>
                            <option value="uy" ${tourist.nationality === 'uy' ? 'selected' : ''}>Uruguay</option>
                            <option value="vi" ${tourist.nationality === 'vi' ? 'selected' : ''}>US Virgin Islands</option>
                            <option value="uz" ${tourist.nationality === 'uz' ? 'selected' : ''}>Uzbekistan</option>
                            <option value="vu" ${tourist.nationality === 'vu' ? 'selected' : ''}>Vanuatu</option>
                            <option value="va" ${tourist.nationality === 'va' ? 'selected' : ''}>Vatican City</option>
                            <option value="ve" ${tourist.nationality === 've' ? 'selected' : ''}>Venezuela</option>
                            <option value="vn" ${tourist.nationality === 'vn' ? 'selected' : ''}>Vietnam</option>
                            <option value="wf" ${tourist.nationality === 'wf' ? 'selected' : ''}>Wallis and Futuna</option>
                            <option value="eh" ${tourist.nationality === 'eh' ? 'selected' : ''}>Western Sahara</option>
                            <option value="ye" ${tourist.nationality === 'ye' ? 'selected' : ''}>Yemen</option>
                            <option value="zm" ${tourist.nationality === 'zm' ? 'selected' : ''}>Zambia</option>
                            <option value="zw" ${tourist.nationality === 'zw' ? 'selected' : ''}>Zimbabwe</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>ID Proof:</label>
                        <select>
                            <option value="">---Select---</option>
                            <option value="Driving Licence" ${tourist.idProof === 'Driving Licence' ? 'selected' : ''}>Driving Licence</option>
                            <option value="PAN Card" ${tourist.idProof === 'PAN Card' ? 'selected' : ''}>PAN Card</option>
                            <option value="VoterID Card" ${tourist.idProof === 'VoterID Card' ? 'selected' : ''}>VoterID Card</option>
                            <option value="Ration Card" ${tourist.idProof === 'Ration Card' ? 'selected' : ''}>Ration Card</option>
                            <option value="Passport" ${tourist.idProof === 'Passport' ? 'selected' : ''}>Passport</option>
                            <option value="Others" ${tourist.idProof === 'Others' ? 'selected' : ''}>Others</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>ID Number:</label>
                        <input type="text" placeholder="ID Number" value="${tourist.idNumber || ''}">
                    </div>
                    <div class="form-group">
                        <button class="remove">Remove Tourist</button>
                    </div>
                </div>
            `;
            touristsDiv.appendChild(div);
        });
    }

    addTouristBtn.addEventListener('click', function() {
        chrome.storage.local.get(['touristData'], function(result) {
            let data = result.touristData || [];
            data.push({name: '', gender: 'M', age: '', fatherName: '', nationality: '', idProof: '', idNumber: ''});
            chrome.storage.local.set({touristData: data}, function() {
                renderTourists(data.slice(1));
            });
        });
    });

    touristsDiv.addEventListener('click', function(e) {
        if (e.target.className === 'remove') {
            const index = Array.from(touristsDiv.children).indexOf(e.target.parentElement);
            chrome.storage.local.get(['touristData'], function(result) {
                let data = result.touristData || [];
                data.splice(index + 1, 1);
                chrome.storage.local.set({touristData: data}, function() {
                    renderTourists(data.slice(1));
                });
            });
        }
    });

    saveDataBtn.addEventListener('click', function() {
        const tourists = document.querySelectorAll('.tourist');
        const editedData = [];
        tourists.forEach(tourist => {
            const inputs = tourist.querySelectorAll('input, select');
            editedData.push({
                name: inputs[0].value,
                gender: inputs[1].value,
                age: inputs[2].value,
                fatherName: inputs[3].value,
                nationality: inputs[4].value,
                idProof: inputs[5].value,
                idNumber: inputs[6].value
            });
        });
        const fullData = [originalData[0], ...editedData];
        chrome.storage.local.set({touristData: fullData}, function() {
            alert('Data saved!');
        });
    });
});