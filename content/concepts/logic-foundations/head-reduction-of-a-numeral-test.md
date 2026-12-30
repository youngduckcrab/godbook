---
title: 숫자로 가르기의 머리 축약
title_en: Head Reduction of a Numeral Test
aliases: [처치 숫자로 가르는 항의 머리 축약, 숫자와 베타 동치인 항으로 가르기, head reduction of a zero test, zero test by head reduction]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 처치 숫자와 베타 동치일 뿐 아직 숫자의 꼴이 아닌 항으로 가를 때에도, 머리 축약은 그 수가 0 이면 첫째 갈래로, 1 이상이면 둘째 갈래로 정확히 간다. 끝나지 않는 찾기가 정규형을 갖지 않는다는 증명에 쓰인다.
requires: [booleans-and-pairs-as-lambda-terms, church-numerals, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, beta-reduction, beta-normal-form, church-rosser-theorem, head-reduction-of-lambda-terms, standardization-theorem]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "3.2절 Natural numbers, p.21"
    checked: original
    note: "가르는 항은 출처의 iszero 이고, 출처는 처치 숫자를 넣었을 때 옳은 값이 나오는지 확인해 보라고 한다. 이 항목은 처치 숫자와 베타 동치인 아무 항을 넣었을 때의 머리 축약을 본다."
  - ref: open-logic-project-text
    loc: "Truth Values and Relations 절, content/lambda-calculus/lambda-definability/truth-values.tex:35–46"
    checked: original
    note: "출처의 IsZero 는 고를 두 항이 참과 거짓의 항인 경우이고, 처치 숫자가 거듭하기라는 것으로 하는 일을 설명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]은 람다 항 항목의 것이고, $\operatorname{ren}_{\mathsf{s}}$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, $\to_{\mathrm h}^n$은 [[head-reduction-of-lambda-terms|머리 축약]]의 것, 처치 숫자 $\overline{g}$는 [[church-numerals|처치 숫자]]의 것, $\mathsf{Z}$는 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 것이다. $D$, $A$, $B$는 항이고 $g$는 수이며 $D =_\beta \overline{g}$라 하자.

1. $g = 0$이면 $\mathsf{Z}DAB \to_{\mathrm h}^n A$인 수 $n \ge 1$이 있다.
2. $g \ge 1$이면 $\mathsf{Z}DAB \to_{\mathrm h}^n B$인 수 $n \ge 1$이 있다.

$\mathsf{Z}DAB$를 $D(\lambda(\operatorname{ren}_{\mathsf{s}}(B)))A$로 바꾸어도 (1)과 (2)가 성립한다.
:::

:::english
Lambda terms are as in "lambda term"; $\operatorname{ren}_{\mathsf{s}}$ is as in "renaming and simultaneous substitution"; $=_\beta$ is as in "beta reduction"; $\to_{\mathrm h}^n$ is as in "head reduction"; the Church numeral $\overline{g}$ is as in "Church numerals"; $\mathsf{Z}$ is as in "booleans and pairs as lambda terms". Let $D$, $A$, $B$ be terms and $g$ a number with $D =_\beta \overline{g}$.

1. If $g = 0$, there is a number $n \ge 1$ with $\mathsf{Z}DAB \to_{\mathrm h}^n A$.
2. If $g \ge 1$, there is a number $n \ge 1$ with $\mathsf{Z}DAB \to_{\mathrm h}^n B$.

Both (1) and (2) also hold with $\mathsf{Z}DAB$ replaced by $D(\lambda(\operatorname{ren}_{\mathsf{s}}(B)))A$.
:::

## 직관

갈림길에서 표지판을 보고 길을 고르는 일을 떠올려 봅시다. 표지판에 "$0$"이나 "$3$"이 똑바로 적혀 있으면 어렵지 않습니다. 이 정리는 표지판에 "$5$에서 $5$를 뺀 수"처럼 아직 계산하지 않은 식이 적혀 있어도, 정해진 순서로 읽어 나가면 옳은 길로 간다고 말합니다. 식이 표지판 $D$, 정해진 순서가 머리 축약, 두 길이 $A$와 $B$입니다.

$\mathsf{Z}DAB$가 $A$나 $B$와 베타 동치라는 것만이라면 $D$를 먼저 $\overline{g}$로 줄이면 됩니다. 여기서 얻으려는 것은 그보다 강합니다. **머리 축약이 도중에 $A$나 $B$ 자체를 지난다**는 것입니다. 머리 축약은 갈 길이 하나뿐이므로, $B$에서 다시 머리 축약이 이어지면 전체가 하나의 긴 머리 축약이 됩니다. 끝없이 되부르는 계산이 정규형을 갖지 않는다는 것을 이렇게 보입니다.

증명은 표준화 정리가 맡습니다. 머리 축약은 $D$를 끝까지 계산하지 않습니다. $D$에서 추상화 두 겹이 드러나고, 그 안의 머리가 "할 일"인지 "시작점"인지 드러나는 데까지만 줄입니다. $g$가 $1$ 이상이면 "할 일"이 먼저 나오고, 할 일은 받은 것을 버리고 $B$를 내놓으므로 $g$가 정확히 몇인지는 끝내 계산하지 않습니다.

## 증명

:::idea
$D \twoheadrightarrow_\beta \overline{g} = \lambda\lambda(v_1^{\,g}v_0)$에 표준화 정리를 세 번 씁니다. 바깥 $\lambda$, 안쪽 $\lambda$, 그 안의 머리를 차례로 머리 축약으로 드러냅니다.
:::

:::hint
$D \twoheadrightarrow_{\mathrm h} \lambda D'$이면 $DPA$의 머리 축약은 $(\lambda D')PA$를 지납니다. 머리 축약은 인수를 덧붙여도 그대로이기 때문입니다.
:::

:::hint
두 인수를 다 넣은 항은 $D''$에 $v_0$에는 $A$를, $v_1$에는 $P$를 한꺼번에 넣은 것입니다. 머리 축약은 대입을 해도 그대로입니다.
:::

:::proof
표준화 정리의 진술을 "표준화의 (1)", 머리 축약의 진술을 "머리의 (3)", 대입의 합성 법칙의 진술을 "합성의 (7)"처럼 인용한다. $P = \lambda(\operatorname{ren}_{\mathsf{s}}(B))$로 둔다. 참·거짓과 짝을 나타내는 람다 항의 (4)에 의해 $\mathsf{Z}DAB \to_{\mathrm h}^3 DPA$이므로 $DPA$에 대해 보이면 된다.

$\overline{g}$는 처치 숫자의 (2)에 의해 [[beta-normal-form|베타 정규형]]이므로 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $D \twoheadrightarrow_\beta \overline{g} = \lambda\lambda(v_1^{\,g}v_0)$이다. [[standardization-theorem|표준화 정리]]의 (1)을 두 번 쓰면 항 $D'$, $D''$이 있어
$$
\begin{gathered}
D \twoheadrightarrow_{\mathrm h} \lambda D', \quad D' \twoheadrightarrow_\beta \lambda(v_1^{\,g}v_0), \\
D' \twoheadrightarrow_{\mathrm h} \lambda D'', \quad D'' \twoheadrightarrow_\beta v_1^{\,g}v_0
\end{gathered}
$$
이다. 머리의 (3)과 (1)에 의해
$$
\begin{aligned}
DPA &\twoheadrightarrow_{\mathrm h} (\lambda D')PA \\
&\to_{\mathrm h} D'[P]A \\
&\twoheadrightarrow_{\mathrm h} (\lambda D'')[P]A \\
&\to_{\mathrm h} \operatorname{sub}_{(P \cdot v){\uparrow}}(D'')[A]
\end{aligned}
$$
이다. 마지막 걸음은 $(\lambda D'')[P] = \lambda(\operatorname{sub}_{(P \cdot v){\uparrow}}(D''))$이기 때문이다. [[composition-of-substitutions|합성]]의 (7)에 의해 마지막 항은 $\sigma = A \cdot (P \cdot v)$로 $\operatorname{sub}_\sigma(D'')$이고, $\sigma(0) = A$, $\sigma(1) = P$이다. 여기까지 적어도 두 걸음이다.

**(1)** $g = 0$이면 $D'' \twoheadrightarrow_\beta v_0$이므로 표준화의 (2)에 의해 $D'' \twoheadrightarrow_{\mathrm h} v_0$이다. 머리의 (3)에 의해 $\operatorname{sub}_\sigma(D'') \twoheadrightarrow_{\mathrm h} \sigma(0) = A$이다.

**(2)** $g \ge 1$이면 $D'' \twoheadrightarrow_\beta v_1(v_1^{\,g-1}v_0)$이므로 표준화의 (2)에 의해 $D'' \twoheadrightarrow_{\mathrm h} v_1R$인 항 $R$이 있다. 머리의 (3)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(D'') \\
&\quad \twoheadrightarrow_{\mathrm h} P\operatorname{sub}_\sigma(R) \\
&\quad \to_{\mathrm h} \operatorname{ren}_{\mathsf{s}}(B)[\operatorname{sub}_\sigma(R)] = B
\end{aligned}
$$
이다. 마지막 등식은 합성의 (7)이다.
:::

## 예시와 반례

:::example[아직 숫자가 아닌 0 으로 가르기]
$D = \mathsf{I}\,\overline{0}$은 처치 숫자가 아니지만 $\overline{0}$과 베타 동치입니다. $P = \lambda(\operatorname{ren}_{\mathsf{s}}(B))$로 쓰면
$$
\begin{aligned}
\mathsf{Z}DAB &\to_{\mathrm h}^3 \mathsf{I}\,\overline{0}\,PA \\
&\to_{\mathrm h} \overline{0}\,PA \to_{\mathrm h}^2 A
\end{aligned}
$$
로 모두 여섯 걸음입니다.
:::

:::example[합을 다 계산하지 않는 가르기]
$D = \mathsf{add}\,\overline{1}\,\overline{1}$이면 $D =_\beta \overline{2}$이고
$$
\begin{aligned}
DPA &\to_{\mathrm h}^4 \overline{1}P(\overline{1}PA) \\
&\to_{\mathrm h}^2 P(\overline{1}PA) \to_{\mathrm h} B
\end{aligned}
$$
로 일곱 걸음입니다. 안쪽의 $\overline{1}PA$는 줄이지 않은 채 버려집니다. $D$는 도중에 $\overline{2}$가 된 적이 없습니다.
:::

:::counterexample[머리 축약이 지나지 않는 베타 동치인 항]
$DPA$가 어떤 항과 베타 동치라고 해서 머리 축약이 그 항을 지나는 것은 아닙니다. $A = \mathsf{I}v_0$, $D = \overline{1}$, $B = \mathsf{I}v_1$이면 $DPA$는 $v_1$과도 $\mathsf{I}(\mathsf{I}v_1)$과도 베타 동치입니다. 머리 축약은 $\overline{1}PA \to_{\mathrm h}^2 PA \to_{\mathrm h} \mathsf{I}v_1 \to_{\mathrm h} v_1$이고, $v_1$은 지나지만 $\mathsf{I}(\mathsf{I}v_1)$은 지나지 않습니다.
:::

## 확인 질문

:::check[$B$에 정규형이 없고 $g = 0$이면 $\mathsf{Z}DAB$는 정규형을 갖는가?]
$A$에 달렸습니다. (1)에 의해 $\mathsf{Z}DAB =_\beta A$이므로, [[beta-normal-form|베타 정규형]]의 (4)에 의해 $\mathsf{Z}DAB$가 정규형을 갖는 것은 정확히 $A$가 가질 때입니다. $B$는 영향을 주지 않습니다.
:::

:::check[$A = B$이면 $D$가 처치 숫자와 베타 동치라는 가정이 없어도 되는가?]
없으면 안 됩니다. $D = \boldsymbol{\Omega}$이면 $DPA$의 머리 축약은 $\boldsymbol{\Omega}PA$로만 되풀이되어 $A$에 닿지 않습니다($A = v_0$일 때 확인해 보세요). 두 갈래가 같아도 가르는 항은 먼저 계산됩니다.
:::
