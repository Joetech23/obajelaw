// Deed of Assignment template — 4 pages matching the exact document format
// User-supplied placeholders: [ASSIGNOR_NAME], [ASSIGNEE_NAME], [ASSIGNOR_ADDRESS],
// [ASSIGNEE_ADDRESS], [LAND_SIZE], [LAND_LOCATION], [AMOUNT_WORDS], [AMOUNT_NUMBERS],
// [DATE_DAY], [DATE_MONTH], [DATE_YEAR]
// Ornament placeholders (filled at render time): {{ORN_TOP}}, {{ORN_BOTTOM}},
// {{ORN_LEFT}}, {{ORN_RIGHT}}

export const DEED_TEMPLATE = `

<!-- ═══════════════════════════════════════ PAGE 1 — COVER ═══ -->
<div class="deed-page deed-cover-page">
  <div class="deed-border-outer">

    <div class="deed-ornament-top">{{ORN_TOP}}</div>

    <div class="deed-ornament-sides">
      <div class="deed-ornament-left">{{ORN_LEFT}}</div>

      <div class="deed-cover-inner">
        <div class="deed-inner-border"></div>

        <p class="cover-title">DEED OF ASSIGNMENT</p>

        <p class="cover-between">BETWEEN</p>

        <p class="cover-party-name">[ASSIGNOR_NAME]</p>
        <p class="cover-party-role">(ASSIGNOR)</p>

        <p class="cover-and">AND</p>

        <p class="cover-party-name">[ASSIGNEE_NAME]</p>
        <p class="cover-party-role">(ASSIGNEE)</p>

        <p class="cover-dated"><em>Dated ……….. Day of………………... [DATE_YEAR].</em></p>

        <div class="cover-preparer">
          <p>Prepared By:</p>
          <p><strong>Obaje Enemaku Esq.</strong></p>
          <p>Agbana, Obaje &amp; Co.</p>
          <p>Legal Practitioner &amp; Consultants</p>
          <p>4B Diplomatic Avenue,</p>
          <p>Behind Vinic Premium Ltd,</p>
          <p>Idah Road,</p>
          <p>Anyigba, Kogi State.</p>
        </div>
      </div>

      <div class="deed-ornament-right">{{ORN_RIGHT}}</div>
    </div>

    <div class="deed-ornament-bottom">{{ORN_BOTTOM}}</div>

  </div>
</div>

<div class="deed-page-break"></div>

<!-- ══════════════════════════════════ PAGE 2 — BODY (WHEREAS) ═══ -->
<div class="deed-page deed-body-page">

  <p class="body-opening">
    <strong><em>This assignment</em></strong> is made the
    <span class="fill-line"></span>
    day of
    <span class="fill-line"></span>
    [DATE_YEAR],
    Between <strong>[ASSIGNOR_NAME]</strong> of [ASSIGNOR_ADDRESS]
    (hereinafter referred to as the &#8220;ASSIGNORS&#8221; which expression shall, where the
    context so admits includes assignors&#8217;s heirs, assigns, personal representatives and
    successors-in-title) of the <strong>ONE PART</strong>
    AND <strong>[ASSIGNEE_NAME]</strong> of [ASSIGNEE_ADDRESS]
    (hereinafter referred to as the &#8220;ASSIGNEE&#8221; which expression shall, where the
    context so admits includes assignee&#8217;s heirs, assigns, personal representatives and
    successors-in-title) of the <strong>OTHER PART</strong>.
  </p>

  <p class="body-heading-bold">WHEREAS</p>

  <ol class="body-numbered-list">
    <li>
      The Assignors are the beneficial owner, occupier and user of that parcel of land measuring
      <strong>[LAND_SIZE]</strong> (more particularly described in the schedule hereunder) lying
      and situated at <strong>[LAND_LOCATION]</strong>.
    </li>
    <li>
      The Assignors are willing to transfer to the Assignee the aforesaid parcel of land and the
      Assignee is willing to accept same for a consideration of the sum of
      <strong>[AMOUNT_WORDS]</strong> (&#8358;[AMOUNT_NUMBERS]) and on the terms and conditions
      herein appearing.
    </li>
    <li>
      The Assignors has not hitherto assigned his interest or alienated the said parcel of land or
      any part thereof to any person(s) or to any company or association for or in exchange of any
      consideration.
    </li>
    <li>
      The Assignors shall obtain the consent or approval of the appropriate authority in respect
      of this assignment; provided where the said consent cannot be obtained the assignors hereby
      executes a Declaration of Trust of the said land in favour of Assignee who shall have the
      right to deal with the land as assignee desires, free from all encumbrances.
    </li>
  </ol>

  <p class="body-page-number">1</p>
</div>

<div class="deed-page-break"></div>

<!-- ══════════════════════════════ PAGE 3 — WITNESSETH + SCHEDULE ═══ -->
<div class="deed-page deed-body-page">

  <h2 class="witnesseth-heading">NOW THIS ASSIGNMENT WITNESSETH</h2>

  <ol class="body-numbered-list">
    <li>
      <strong>IN PURSUANCE</strong> of this Assignment and in consideration of the sum
      <strong>[AMOUNT_WORDS]</strong> (&#8358;[AMOUNT_NUMBERS]) paid by the assignee to the
      assignors before the execution of this assignment (the receipt whereof the assignors hereby
      acknowledges) the assignors hereby assigns unto the assignee the possession and the
      unexpired rights and interest in the said land lying and situated at
      <strong>[LAND_LOCATION]</strong>.
    </li>
    <li>
      The Assignors hereby covenants that there are no subsisting third party rights or charges or
      claims of any nature or kind on the assigned land and the assignors also undertakes to at all
      time keep the assignee and assignee&#8217;s successor-in-title indemnified against all
      liabilities in respect of the land.
    </li>
    <li>
      The Assignors hereby undertakes to execute further documents whenever necessary and desirable
      in respect of the assigned parcel of land in favour of the assignee or assignee&#8217;s
      successor-in-title and to submit to the assignee all documents on the said parcel of land
      which are now in the possession of the assignors or which may come into their possession or
      custody.
    </li>
  </ol>

  <div class="schedule-block">
    <hr class="schedule-rule" />
    <p class="schedule-title">SCHEDULE REFFERED TO</p>
    <p class="schedule-body">
      All That Parcel of land measuring <strong>[LAND_SIZE]</strong> and situated at
      <strong>[LAND_LOCATION]</strong>.
    </p>
    <hr class="schedule-rule" />
  </div>

  <p class="in-witness-para">
    <strong>IN WITNESS</strong> whereof the parties set their hands and seal the day and year
    first above written.
  </p>

  <p class="body-page-number">2</p>
</div>

<div class="deed-page-break"></div>

<!-- ══════════════════════════════════ PAGE 4 — SIGNATURES ═══ -->
<div class="deed-page deed-body-page">

  <!-- ASSIGNOR block -->
  <div class="sig-section">
    <div class="sig-left">
      <p class="sig-sealed-label">Signed, Sealed and Delivered</p>
      <p class="sig-sealed-label">(By Within-named Assignor)</p>
    </div>
    <div class="sig-right">
      <div class="sig-line-right"></div>
      <p class="sig-name-right">[ASSIGNOR_NAME]</p>
    </div>
  </div>

  <div class="witness-block">
    <p class="witness-label">In the presence of:</p>
    <p class="witness-field">Name: <span class="witness-line long"></span></p>
    <p class="witness-field">Address: <span class="witness-line long"></span></p>
    <p class="witness-field"><span class="witness-line full"></span></p>
    <p class="witness-field">Occupation: <span class="witness-line med"></span></p>
    <p class="witness-field">Signature: <span class="witness-line med"></span></p>
  </div>

  <div class="witness-block">
    <p class="witness-label">In the presence of:</p>
    <p class="witness-field">Name: <span class="witness-line long"></span></p>
    <p class="witness-field">Address: <span class="witness-line long"></span></p>
    <p class="witness-field"><span class="witness-line full"></span></p>
    <p class="witness-field">Occupation: <span class="witness-line med"></span></p>
    <p class="witness-field">Signature: <span class="witness-line med"></span></p>
  </div>

  <!-- ASSIGNEE block -->
  <div class="sig-section" style="margin-top:36px;">
    <div class="sig-left">
      <p class="sig-sealed-label">Signed, Sealed and Delivered</p>
      <p class="sig-sealed-label">(By Within-named Assignee)</p>
    </div>
    <div class="sig-right">
      <div class="sig-line-right"></div>
      <p class="sig-name-right">[ASSIGNEE_NAME]</p>
    </div>
  </div>

  <div class="witness-block">
    <p class="witness-label">In the presence of:</p>
    <p class="witness-field">Name: <span class="witness-line long"></span></p>
    <p class="witness-field">Address: <span class="witness-line long"></span></p>
    <p class="witness-field"><span class="witness-line full"></span></p>
    <p class="witness-field">Occupation: <span class="witness-line med"></span></p>
    <p class="witness-field">Signature: <span class="witness-line med"></span></p>
  </div>

  <p class="body-page-number">3</p>
</div>

`;
