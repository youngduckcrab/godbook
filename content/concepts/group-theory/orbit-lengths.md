---
title: 궤도의 점과 길이
title_en: Points of an Orbit and Lengths
aliases: [궤도의 점의 길이, 유한 반사군의 궤도 세기, 가장 짧은 대표와 궤도, lengths of orbit points, counting orbits of a finite reflection group]
kind: proposition
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "닫힌 방의 점의 궤도는 그 안정자의 가장 짧은 잉여류 대표와 하나씩 짝지어진다. 대표의 길이는 궤도의 점과의 내적이 음수인 양근의 수이다. 그래서 군을 다 늘어놓지 않고 궤도의 점에서 길이를 읽을 수 있다."
requires: [reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, coxeter-presentation-of-a-finite-reflection-group, closed-chamber-is-a-fundamental-domain, minimal-coset-representatives, standard-parabolic-subgroup, length-and-positive-roots, coxeter-system, root-system, inner-product-space, orthogonal-map, orbit-of-an-action, orbit-stabilizer-theorem, left-coset, injective-surjective-bijective, finite-set, number-of-elements-is-unique]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "Lemma 9.7, p.40"
    checked: original
    note: "출처에는 오른쪽 잉여류 W_I a 의 가장 짧은 대표의 성질이 있다. 이 항목은 그 대표를 유한 반사군의 궤도의 점으로 바꾸어 읽는다."
  - ref: geck-malle-reflection-groups
    loc: "2.12 Proposition, p.16"
    checked: original
    note: "원소의 길이가 그 원소가 음근으로 보내는 양근의 개수라는 것이 있다. (2)는 이 등식을 궤도의 점과 양근의 내적의 부호로 옮긴 것이다. 출처는 증명을 붙이지 않는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3절, Weak(W) 의 기하적 해석을 말하는 문단, p.20"
    checked: original
    note: "출처는 방의 안쪽 점의 궤도가 방마다 한 점씩 |W| 개라고 적는다. 확인 질문 '$x \\in C_\\Delta$이면 (1)과 (2)는 무엇을 말하는가?'의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$E$는 유한차원 실내적공간, $\Phi$는 $E$ 안의 [[reflection-root-system|반사 근계]]이고 $W = W(\Phi)$는 [[finite-reflection-group|유한 반사군]]의 것이다. $\Delta = \{\alpha_1, \dots, \alpha_n\}$($n \ge 0$, $\alpha_i$는 서로 다르다)은 $\Phi$의 [[simple-system-of-a-reflection-root-system|단순계]]이고 $\Phi^+$, $\Phi^-$는 그 양근과 음근 전체이며 $s_i = s_{\alpha_i}$이다. 길이 $\operatorname{len}$은 [[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (1)의 콕세터 계 $(W; s_1, \dots, s_n)$에서 잰다. 닫힌 방 $\overline{C}_\Delta$와 $I(x)$는 [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]], $W_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]], $W^I$는 [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 것이다. $y \in E$에 대하여
$$
\operatorname{N}(y) = |\{\beta \in \Phi^+ : \langle y, \beta \rangle < 0\}|
$$
로 쓴다.

다음이 성립한다. $x \in \overline{C}_\Delta$이고 $I = I(x)$이며 $O = \{w(x) : w \in W\}$는 $x$의 궤도이다.

1. (**궤도와 대표**) $u$를 $u(x)$로 보내는 함수 $W^I \to O$는 전단사이다. 따라서 $|O| = |W^I| = |W| / |W_I|$이다.
2. (**길이는 내적이 음수인 양근의 수**) $u \in W^I$이면 $\operatorname{len}(u) = \operatorname{N}(u(x))$이다. 따라서 $0$ 이상인 정수 $k$마다 $\operatorname{N}(y) = k$인 $y \in O$의 개수는 길이가 $k$인 $W^I$의 원소의 개수와 같다.
3. (한 걸음) $y \in E$이고 $1 \le i \le n$이라 하자. $\langle y, \alpha_i \rangle > 0$이면 $\operatorname{N}(s_i(y)) = \operatorname{N}(y) + 1$이고, $\langle y, \alpha_i \rangle < 0$이면 $\operatorname{N}(s_i(y)) = \operatorname{N}(y) - 1$이며, $\langle y, \alpha_i \rangle = 0$이면 $s_i(y) = y$이다. $\operatorname{N}(y) = 0$인 것은 정확히 $y \in \overline{C}_\Delta$일 때이다.
:::

:::english
$E$ is a finite-dimensional real inner product space, $\Phi$ is a reflection root system in $E$ and $W = W(\Phi)$. $\Delta = \{\alpha_1, \dots, \alpha_n\}$ (with $n \ge 0$ and distinct $\alpha_i$) is a simple system of $\Phi$, $\Phi^+$ and $\Phi^-$ are the sets of its positive and negative roots, and $s_i = s_{\alpha_i}$. The length $\operatorname{len}$ is taken in the Coxeter system $(W; s_1, \dots, s_n)$ of (1) of the entry on the Coxeter presentation. The closed chamber $\overline{C}_\Delta$, $I(x)$, $W_I$ and $W^I$ are as in their entries. For $y \in E$ we write $\operatorname{N}(y) = |\{\beta \in \Phi^+ : \langle y, \beta \rangle < 0\}|$.

The following hold, where $x \in \overline{C}_\Delta$, $I = I(x)$ and $O = \{w(x) : w \in W\}$ is the orbit of $x$.

(1) (**The orbit and the representatives**) The map $W^I \to O$ sending $u$ to $u(x)$ is a bijection. Hence $|O| = |W^I| = |W| / |W_I|$.

(2) (**The length is the number of positive roots with negative inner product**) If $u \in W^I$ then $\operatorname{len}(u) = \operatorname{N}(u(x))$. Hence for every integer $k \ge 0$ the number of $y \in O$ with $\operatorname{N}(y) = k$ equals the number of elements of $W^I$ of length $k$.

(3) (One step) Let $y \in E$ and $1 \le i \le n$. If $\langle y, \alpha_i \rangle > 0$ then $\operatorname{N}(s_i(y)) = \operatorname{N}(y) + 1$, if $\langle y, \alpha_i \rangle < 0$ then $\operatorname{N}(s_i(y)) = \operatorname{N}(y) - 1$, and if $\langle y, \alpha_i \rangle = 0$ then $s_i(y) = y$. $\operatorname{N}(y) = 0$ if and only if $y \in \overline{C}_\Delta$.
:::

## 직관

닫힌 방에 점을 하나 찍고 거울에 비추어 나갑니다. 점이 거울 하나를 넘어갈 때마다 한 걸음 멀어졌다고 합시다. 지금 있는 점과 처음 점 사이를 가로막는 거울의 수를 세면 몇 걸음 만에 왔는지 알 수 있습니다. $\operatorname{N}(y)$가 바로 $y$와 닫힌 방 사이를 가로막는 거울의 수입니다.

처음 점이 거울 위에 있으면 여러 원소가 같은 점을 만듭니다. 그 가운데 가장 짧은 것이 하나 있고, 그것이 $W^I$의 원소입니다. 그래서 궤도의 점마다 "여기까지 오는 가장 짧은 길"의 길이가 적힙니다.

이것이 쓸모 있는 까닭은 궤도가 군보다 훨씬 작을 수 있기 때문입니다. 정육면체의 대칭군은 원소가 $48$개이지만 면의 중심은 여섯 개뿐입니다. 여섯 점에서 내적의 부호만 세면 길이가 몇인 대표가 몇 개인지 모두 나옵니다.

## 증명

:::idea
(1)은 안정자를 이미 알고 있으므로 궤도와 잉여류의 대응입니다. (2)에서는 $u^{-1}$이 뒤집는 양근을 셉니다. $\langle u(x), \beta \rangle = \langle x, u^{-1}(\beta) \rangle$이므로 내적이 음수이면 뒤집힌 근이고, 거꾸로 뒤집혔는데 내적이 $0$인 근은 $u \in W^I$일 때 없습니다.
:::

:::hint
$\delta \in \Phi^+$이고 $\langle x, \delta \rangle = 0$이면 $\delta$에 쓰인 단순근은 모두 $x$와 직교합니다. 그런 $\delta$를 $u \in W^I$는 어디로 보내나요?
:::

:::proof
$W$의 원소는 직교사상이다(유한 반사군의 (1)).

**(1)** 닫힌 방과 안정자의 (3)에 의해 $x$의 안정자는 $W_I$이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (1)에 의해 $wW_I$를 $w(x)$로 보내는 $W/W_I \to O$는 전단사이고, 매개 부분군의 잉여류와 가장 짧은 대표의 (3)에 의해 $u$를 $uW_I$로 보내는 $W^I \to W/W_I$도 전단사이다. 이 둘을 합성한다. 원소의 개수는 같은 항목의 (3)의 $|W| = |W^I| \cdot |W_I|$에서 나온다.

**(2)** $u \in W^I$라 하자. $\operatorname{len}(u) = \operatorname{len}(u^{-1})$이고 유한 반사군의 콕세터 표시의 (3)에 의해 이것은 $u^{-1}(\beta) \in \Phi^-$인 $\beta \in \Phi^+$의 개수이다. 그러므로 $\beta \in \Phi^+$에 대하여 $\langle u(x), \beta \rangle < 0$인 것이 정확히 $u^{-1}(\beta) \in \Phi^-$일 때임을 보이면 된다. $\langle u(x), \beta \rangle = \langle x, u^{-1}(\beta) \rangle$이고 $x \in \overline{C}_\Delta$는 모든 양근과의 내적이 $0$ 이상이다.

$\langle u(x), \beta \rangle < 0$이면 $u^{-1}(\beta)$는 양근이 아니므로 음근이다. 거꾸로 $u^{-1}(\beta) = -\delta$, $\delta \in \Phi^+$라 하면 $\langle u(x), \beta \rangle = -\langle x, \delta \rangle \le 0$이다. $\langle x, \delta \rangle = 0$이라 가정하자. $\delta = c_1\alpha_1 + \cdots + c_n\alpha_n$, $c_i \ge 0$이라 쓰면 $c_i\langle x, \alpha_i \rangle \ge 0$의 합이 $0$이므로, $c_i > 0$인 $i$에서 $\langle x, \alpha_i \rangle = 0$, 곧 $i \in I$이다. $i \in I$이면 $\operatorname{len}(us_i) > \operatorname{len}(u)$이므로 유한 반사군의 콕세터 표시의 (3)에 의해 $u(\alpha_i) \in \Phi^+$이다. 따라서 $u(\delta)$는 양근의 $0$ 이상의 계수로 된 일차결합인 근이므로 양근이다. 그런데 $u(\delta) = -\beta \in \Phi^-$이므로 모순이다. 그러므로 $\langle u(x), \beta \rangle < 0$이다. 둘째 문장은 (1)과 함께 바로 나온다.

**(3)** $\beta \in \Phi^+$이면 $\langle s_i(y), \beta \rangle = \langle y, s_i(\beta) \rangle$이다. [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (1)에 의해 $s_i$는 $\Phi^+ - \{\alpha_i\}$를 자기 자신으로 보내는 전단사이므로, $\alpha_i$가 아닌 양근 가운데 내적이 음수인 것의 개수는 $y$와 $s_i(y)$에서 같다. $\langle s_i(y), \alpha_i \rangle = -\langle y, \alpha_i \rangle$이므로 앞의 두 경우가 나온다. $\langle y, \alpha_i \rangle = 0$이면 $s_i(y) = y$이다. 양근은 $\alpha_1, \dots, \alpha_n$의 $0$ 이상의 계수로 된 일차결합이고 $\Delta \subseteq \Phi^+$이므로, $\operatorname{N}(y) = 0$인 것은 정확히 모든 $i$에서 $\langle y, \alpha_i \rangle \ge 0$일 때이다.
:::

## 예시와 반례

:::example[정육면체의 면의 중심]
$\mathbb{R}^3$에서 $\pm e_i \pm e_j$($i < j$)와 $\pm e_i$로 된 반사 근계의 단순계 $e_1 - e_2$, $e_2 - e_3$, $e_3$을 고르면 양근은 $e_i - e_j$, $e_i + e_j$($i < j$)와 $e_i$의 아홉 개입니다. $x = e_1$이면 $I(x) = \{2, 3\}$이고 궤도는 여섯 점입니다.

| $y$ | $e_1$ | $e_2$ | $e_3$ | $-e_3$ | $-e_2$ | $-e_1$ |
|---|---|---|---|---|---|---|
| $\operatorname{N}(y)$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |

$W^I$에는 길이가 $0$부터 $5$까지인 원소가 하나씩 있습니다. $y = -e_3$에서 내적이 음수인 양근은 $e_1 + e_3$, $e_2 + e_3$, $e_3$입니다.
:::

:::example[0 과 1 의 열]
$\Phi = \{e_i - e_j : i \ne j\} \subseteq \mathbb{R}^4$, $\alpha_i = e_i - e_{i+1}$이고 $x = (1, 1, 0, 0)$이라 합시다. 궤도는 $1$이 둘, $0$이 둘인 열 여섯 개이고, $\operatorname{N}(y)$는 $i < j$이고 $y_i < y_j$인 쌍의 수, 곧 $0$이 $1$보다 앞에 놓인 쌍의 수입니다. $1100$, $1010$, $1001$, $0110$, $0101$, $0011$에서 차례로 $0$, $1$, $2$, $2$, $3$, $4$입니다.
:::

:::counterexample[가장 짧은 대표가 아니면 식이 틀린다]
(2)에서 $u \in W^I$라는 조건을 뺄 수 없습니다. $i \in I$이면 $s_i(x) = x$이므로 $\operatorname{N}(s_i(x)) = 0$이지만 $\operatorname{len}(s_i) = 1$입니다.
:::

:::counterexample[닫힌 방 밖의 점에서 시작하면]
$x \notin \overline{C}_\Delta$이면 (2)의 식은 $u = 1$에서부터 틀립니다. $\operatorname{len}(1) = 0$이지만 (3)에 의해 $\operatorname{N}(x) > 0$입니다.
:::

## 확인 질문

:::check[$x \in C_\Delta$이면 (1)과 (2)는 무엇을 말하는가?]
$I = \emptyset$이므로 $W^I = W$입니다. 궤도의 점은 $|W|$개이고, 모든 $w \in W$에서 $\operatorname{len}(w)$는 $w(x)$와의 내적이 음수인 양근의 수입니다. 곧 $x$와 $w(x)$ 사이를 가로막는 거울의 수입니다.
:::

:::check[궤도의 점 가운데 $\operatorname{N}$의 값이 가장 큰 것은 어디에 있는가?]
$-\overline{C}_\Delta$에 있습니다. $\langle y, \alpha_i \rangle > 0$인 $i$가 있으면 (3)에 의해 $s_i(y)$에서 값이 더 커지므로, 가장 큰 곳에서는 모든 $i$에서 $\langle y, \alpha_i \rangle \le 0$입니다.
:::
