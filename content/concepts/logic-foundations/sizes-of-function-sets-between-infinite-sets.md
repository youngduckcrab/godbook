---
title: 무한집합 사이의 함수 전체의 크기
title_en: "Sizes of Function Sets Between Infinite Sets"
aliases: [함수 전체의 집합의 크기, 기수의 거듭제곱, cardinal exponentiation]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "B × B 가 B 로 단사로 들어가면, 원소가 둘 이상이고 B 의 멱집합보다 크지 않은 집합 A 에 대하여 B 에서 A 로의 함수 전체가 B 의 멱집합과 크기가 같다는 것을 증명한다. 이로부터 실수에서 실수로의 함수 전체가 실수의 멱집합과 크기가 같다는 것을 얻는다."
requires: [number-of-functions, comparing-cardinalities, equal-cardinality, power-set, cardinality-of-products-and-function-sets, consequences-of-cantor-bernstein, cantors-theorem, square-of-an-infinite-well-orderable-set, self-pairing-set, reals-and-power-set-of-naturals]
sources:
  - ref: open-logic-project-text
    loc: "Some Simplification with Cardinal Exponentiation 절의 명제 세 개(simplecardexpo, cardexpo2reduct 와 그다음 것), content/set-theory/card-arithmetic/expotough.tex:15–66, 89–100"
    checked: original
    note: "출처는 무한 기수에 대하여 2 ≤ a ≤ b 인 경우와 b < a ≤ 2^b 인 경우를 나누어 a^b = 2^b 을 보인다. (3)은 두 경우를 합치고, 무한 기수라는 가정을 |B × B| ≤ |B| 로 바꾼 것이다. 부등식의 사슬은 출처의 것과 같다. (4)는 simplecardexpo 의 둘째 등식이다."
  - ref: mathlib4-set-theory
    loc: "power_self_eq, power_eq_two_power, SetTheory/Cardinal/Arithmetic.lean:576, 592; power_mul, SetTheory/Cardinal/Order.lean:237; aleph0_power_aleph0, continuum_power_aleph0, SetTheory/Cardinal/Continuum.lean:164, 172"
    checked: original
    note: "출처는 무한 기수 c 에서 c^c = 2^c 이라는 것과, 2 ≤ c₂ ≤ c₁ 이고 c₁ 이 무한이면 c₂^c₁ = 2^c₁ 이라는 것을 보인다. (5)에 대응한다. power_mul 은 (4)에, 뒤의 두 정리는 (6)의 ℕ 에서 ℕ 과 ℝ 로 가는 함수의 집합에 대응한다."
  - ref: open-logic-project-text
    loc: "Defining the Basic Operations 절, lem:SizePowerset2Exp, cantorcor, continuumis2aleph0, content/set-theory/card-arithmetic/opps.tex:113–149, 160–173"
    checked: original
    note: "출처는 부분집합을 특성함수로 바꾸어 멱집합의 크기를 2 의 거듭제곱으로 적고, 기수 a 가 2^a 보다 작다는 것과 실수 전체의 크기가 2^ω 라는 것을 끌어낸다. (3)과 (6)의 바탕이 되는 사실이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$A$, $B$, $C$는 집합이고, $A^B$는 [[number-of-functions|함수의 개수]]의 진술에서 정한 $B$에서 $A$로의 함수 전체의 집합이다. 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이고, $\mathscr{P}(B)$는 [[power-set|멱집합]]이다. (1)–(3)에서 $B$는 $|B \times B| \le |B|$인 집합이다. 정렬할 수 있다고도 무한집합이라고도 가정하지 않는다. 다음이 성립한다.

1. ($B$에서 $\mathscr{P}(B)$로 가는 함수) $|\mathscr{P}(B)^B| = |\mathscr{P}(B)|$이다.
2. (위에서 누르기) $|A| \le |\mathscr{P}(B)|$이고 $|C| \le |B|$이면 $|A^C| \le |\mathscr{P}(B)|$이다.
3. (함수의 집합의 크기) $A$에 서로 다른 두 원소가 있고 $|A| \le |\mathscr{P}(B)|$이면 $|A^B| = |\mathscr{P}(B)|$이다. 따라서 이때 $|B| < |A^B|$이다.
4. (지수가 곱집합일 때) 모든 집합 $A$, $B$, $C$에서 $|(A^B)^C| = |A^{C \times B}|$이다. 따라서 $|C \times B| = |B|$이면 $|(A^B)^C| = |A^B|$이다.
5. (정렬할 수 있는 무한집합) $K$가 정렬할 수 있는 무한집합이고 $A$에 서로 다른 두 원소가 있으며 $|A| \le |K|$이면 $|A^K| = |K^K| = |\mathscr{P}(K)|$이다.
6. (자연수와 실수) $|\mathbb{N}^{\mathbb{N}}| = |\mathbb{R}^{\mathbb{N}}| = |\mathbb{R}|$이고 $|\mathbb{R}^{\mathbb{R}}| = |\{0, 1\}^{\mathbb{R}}| = |\mathscr{P}(\mathbb{R})|$이다. 따라서 $|\mathbb{R}| < |\mathbb{R}^{\mathbb{R}}|$이다.
:::

:::english
$A$, $B$, $C$ are sets, and $A^B$ is the set of all functions from $B$ to $A$. The notations for sizes are those of the entries on comparing cardinalities and on equal cardinality, and $\mathscr{P}(B)$ is the power set. In (1)–(3), $B$ is a set with $|B \times B| \le |B|$; it is not assumed to be well-orderable or infinite. The following hold.

1. (Functions from $B$ to $\mathscr{P}(B)$) $|\mathscr{P}(B)^B| = |\mathscr{P}(B)|$.
2. (Bound from above) If $|A| \le |\mathscr{P}(B)|$ and $|C| \le |B|$, then $|A^C| \le |\mathscr{P}(B)|$.
3. (The size of a set of functions) If $A$ has two distinct elements and $|A| \le |\mathscr{P}(B)|$, then $|A^B| = |\mathscr{P}(B)|$. Hence $|B| < |A^B|$ in this case.
4. (A product as exponent) For all sets $A$, $B$, $C$ we have $|(A^B)^C| = |A^{C \times B}|$. Hence if $|C \times B| = |B|$, then $|(A^B)^C| = |A^B|$.
5. (Infinite well-orderable sets) If $K$ is an infinite well-orderable set, $A$ has two distinct elements and $|A| \le |K|$, then $|A^K| = |K^K| = |\mathscr{P}(K)|$.
6. (Natural and real numbers) $|\mathbb{N}^{\mathbb{N}}| = |\mathbb{R}^{\mathbb{N}}| = |\mathbb{R}|$ and $|\mathbb{R}^{\mathbb{R}}| = |\{0, 1\}^{\mathbb{R}}| = |\mathscr{P}(\mathbb{R})|$. Hence $|\mathbb{R}| < |\mathbb{R}^{\mathbb{R}}|$.
:::

## 직관

$B$의 부분집합 하나를 정하는 것은 $B$의 원소마다 "든다"와 "들지 않는다" 가운데 하나를 적는 일입니다. 적을 수 있는 값을 두 가지에서 실수 전체로 늘리면 함수가 훨씬 많아질 것 같습니다. 그러나 $B = \mathbb{R}$이면 그렇지 않습니다.

까닭은 표를 넓게 펼쳐 볼 수 있기 때문입니다. $B$에서 $\mathscr{P}(B)$로의 함수는 $B$의 원소마다 $B$의 부분집합 하나를 적은 것입니다. 부분집합은 다시 $B$의 원소마다 "든다", "들지 않는다"를 적은 것이므로, 전체로는 $B \times B$의 원소마다 두 값 가운데 하나를 적은 표입니다. $B \times B$가 $B$보다 크지 않으면 이 표는 $B$ 위의 표로 옮겨 적을 수 있습니다. 값의 가짓수를 두 가지에서 $\mathscr{P}(B)$만큼까지 늘려도 함수의 집합은 커지지 않는 셈입니다.

이 논증에는 정렬이 쓰이지 않습니다. 필요한 것은 $|B \times B| \le |B|$ 하나이고, $\mathbb{N}$과 $\mathbb{R}$은 이 조건을 만족합니다.

## 증명

:::idea
$\mathscr{P}(B)$를 $\{0, 1\}^B$로 바꾸고, 함수를 값으로 갖는 함수를 곱집합 위의 함수로 바꿉니다. 그러면 $\mathscr{P}(B)^B$는 $\{0, 1\}^{B \times B}$, 곧 $\mathscr{P}(B \times B)$와 크기가 같습니다. 아래에서 누르는 쪽은 $\{0, 1\}$이 $A$로 단사로 들어간다는 것입니다.
:::

:::proof
아래에서 "곱 (n)"은 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]], "따름 (n)"은 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름정리]]의 번호이다.

**4의 증명.** 곱 (5)에 의해 $|A^{C \times B}| = |(A^B)^C|$이다. $|C \times B| = |B|$이면 곱 (4)의 (i)에 의해 $|A^{C \times B}| = |A^B|$이다.

**1의 증명.** 곱 (7)의 (i)에 의해 $|\mathscr{P}(B)| = |\{0, 1\}^B|$이다. 여기에 곱 (3), 위에서 보인 (4), 곱 (7)의 (i)과 (ii)를 차례로 쓰면
$$
\begin{aligned}
|\mathscr{P}(B)^B| &= |(\{0, 1\}^B)^B| \\
&= |\{0, 1\}^{B \times B}| \\
&= |\mathscr{P}(B \times B)| \\
&\le |\mathscr{P}(B)|
\end{aligned}
$$
이다. 마지막 부등호에 $|B \times B| \le |B|$를 썼다. 거꾸로 $B \ne \emptyset$이면 $S \in \mathscr{P}(B)$에 모든 값이 $S$인 함수를 대응시키는 함수는 $\mathscr{P}(B)$에서 $\mathscr{P}(B)^B$로의 단사이다. $B = \emptyset$이면 $\mathscr{P}(B) = \{\emptyset\}$이고 [[number-of-functions|함수의 개수]]의 (1)에 의해 $\mathscr{P}(B)^B = \{\emptyset\}$이다. 어느 경우에나 $|\mathscr{P}(B)| \le |\mathscr{P}(B)^B|$이고, 따름 (1)에 의해 등호가 성립한다.

**2의 증명.** 곱 (3)에 의해 $|A^C| \le |\mathscr{P}(B)^C|$이다. $\mathscr{P}(B)$는 $\emptyset$을 원소로 가지므로 공집합이 아니고, $|C| \le |B|$이므로 곱 (4)의 (ii)에 의해 $|\mathscr{P}(B)^C| \le |\mathscr{P}(B)^B|$이다. (1)에 의해 $|A^C| \le |\mathscr{P}(B)|$이다.

**3의 증명.** $A$의 서로 다른 두 원소 $a_0$, $a_1$에 대하여 $0$을 $a_0$으로, $1$을 $a_1$로 보내는 함수는 $\{0, 1\}$에서 $A$로의 단사이다. 곱 (3)과 곱 (7)의 (i)에 의해 $|\mathscr{P}(B)| = |\{0, 1\}^B| \le |A^B|$이다. $C = B$로 둔 (2)에 의해 $|A^B| \le |\mathscr{P}(B)|$이고, 따름 (1)에 의해 등호가 성립한다. [[cantors-theorem|칸토어의 정리]]에 의해 $|B| < |\mathscr{P}(B)|$이므로 $|B| < |A^B|$이다.

**5의 증명.** [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $|K \times K| = |K|$이다. $|A| \le |K| \le |\mathscr{P}(K)|$이므로 $B = K$로 둔 (3)에 의해 $|A^K| = |\mathscr{P}(K)|$이다. $K$는 무한집합이므로 서로 다른 두 원소를 갖고, $A$를 $K$로 바꾸어도 가정이 성립하므로 $|K^K| = |\mathscr{P}(K)|$이다.

**6의 증명.** [[self-pairing-set|짝지을 수 있는 집합]]의 (5)에 의해 $|\mathbb{N} \times \mathbb{N}| \le |\mathbb{N}|$이고 $|\mathbb{R} \times \mathbb{R}| \le |\mathbb{R}|$이다. [[reals-and-power-set-of-naturals|실수와 자연수의 멱집합]]의 (3)에 의해 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이고, 칸토어의 정리에 의해 $|\mathbb{N}| \le |\mathscr{P}(\mathbb{N})|$이다. $B = \mathbb{N}$으로 두고 $A$를 $\mathbb{N}$과 $\mathbb{R}$로 둔 (3)에 의해 $|\mathbb{N}^{\mathbb{N}}| = |\mathbb{R}^{\mathbb{N}}| = |\mathscr{P}(\mathbb{N})| = |\mathbb{R}|$이다. $B = \mathbb{R}$로 두고 $A$를 $\mathbb{R}$과 $\{0, 1\}$로 두면, $|\{0, 1\}| \le |\mathbb{R}| \le |\mathscr{P}(\mathbb{R})|$이므로 (3)에 의해 $|\mathbb{R}^{\mathbb{R}}| = |\{0, 1\}^{\mathbb{R}}| = |\mathscr{P}(\mathbb{R})|$이고 $|\mathbb{R}| < |\mathbb{R}^{\mathbb{R}}|$이다.
:::

## 예시와 반례

:::example[실수열과 실함수]
(6)에 의해 실수열 전체 $\mathbb{R}^{\mathbb{N}}$은 $\mathbb{R}$과 크기가 같습니다. 실수를 무한히 늘어놓은 열 하나를 실수 하나로 나타낼 수 있다는 뜻입니다. 반면 $\mathbb{R}$에서 $\mathbb{R}$로의 함수 전체는 $\mathbb{R}$보다 크고, 값이 $0$과 $1$뿐인 함수만 모아도 이미 그만큼 많습니다.
:::

:::example[가산 서수의 열]
$K = H(\mathbb{N})$이면 (5)에 의해 $H(\mathbb{N})$에서 $\mathbb{N}$으로의 함수 전체와 $H(\mathbb{N})$에서 $H(\mathbb{N})$으로의 함수 전체는 모두 $\mathscr{P}(H(\mathbb{N}))$과 크기가 같습니다.
:::

:::counterexample[값의 집합이 한 점이거나 공집합인 경우]
$A = \{a\}$이면 $B$에서 $A$로의 함수는 하나뿐입니다. $A = \emptyset$이고 $B \ne \emptyset$이면 함수가 하나도 없습니다. 그래서 (3)에는 $A$에 서로 다른 두 원소가 있다는 가정이 붙습니다. (2)는 위에서만 누르므로 이런 $A$에서도 성립합니다.
:::

:::counterexample[$|B \times B| \le |B|$가 아닌 경우]
$B = \{1, 2\}$이고 $A = \{1, 2, 3\}$이라 합시다. $\mathscr{P}(B)$는 원소가 넷이므로 $|A| \le |\mathscr{P}(B)|$이지만, $B$에서 $A$로의 함수는 $3^2 = 9$개여서 $|A^B| = |\mathscr{P}(B)|$가 아닙니다. $B \times B$는 원소가 넷이어서 $B$로 단사로 들어가지 않습니다.
:::

## 확인 질문

:::check[$B$가 한 점이면 (3)은 무엇을 말하는가?]
$B \times B$도 한 점이므로 가정 $|B \times B| \le |B|$가 성립합니다. $\mathscr{P}(B)$는 원소가 둘이므로 $A$는 원소가 정확히 둘이고, $B$에서 $A$로의 함수도 둘입니다. 따라서 $|A^B| = |\mathscr{P}(B)|$라는 결론이 맞습니다.
:::

:::check[$|(\mathbb{R}^{\mathbb{N}})^{\mathbb{N}}| = |\mathbb{R}|$은 어떻게 나오는가?]
$|\mathbb{N} \times \mathbb{N}| = |\mathbb{N}|$이므로 (4)에 의해 $|(\mathbb{R}^{\mathbb{N}})^{\mathbb{N}}| = |\mathbb{R}^{\mathbb{N}}|$이고, (6)에 의해 이것은 $|\mathbb{R}|$과 같습니다. 실수열의 열은 번호 두 개로 읽는 실수의 표이고, 그 표를 한 줄로 다시 늘어놓은 것입니다.
:::
