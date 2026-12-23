---
title: E₄ 와 E₆ 이 만드는 기저
title_en: Bases Built from E₄ and E₆
aliases: [모듈러 형식의 공간의 기저, "𝐄₄^a𝐄₆^b", 모든 모듈러 형식은 E₄ 와 E₆ 의 식, basis of modular forms in E4 and E6]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "0 이상인 짝수 k 에서 4a + 6b = k 인 0 이상인 정수의 쌍 (a, b) 의 개수는 무게 k 인 모듈러 형식의 공간의 차원과 같고, 𝐄₄^a𝐄₆^b 들이 그 공간의 기저이다. 그래서 모든 모듈러 형식은 𝐄₄ 와 𝐄₆ 의 거듭제곱의 곱으로 꼭 한 가지로 나타난다. 무게가 12 의 배수이면 𝐄₄ 의 세제곱과 𝚫 로 만드는 기저도 있다."
requires: [strong-induction, even-and-odd, divisibility, finite-set, number-of-elements-is-unique, disjoint-union-count, complex-finite-sum, power-of-a-complex-number, complex-polynomial-function, growth-of-complex-polynomial, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, q-expansion-of-eisenstein-series, eisenstein-series-examples, modular-discriminant, discriminant-is-a-cusp-form, cusp-forms-are-multiples-of-discriminant, modular-forms-of-small-weight, dimension-of-spaces-of-modular-forms, discriminant-from-e4-and-e6]
sources:
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Theorem 2.17, Example 2.19, p.19–20; 2.3절 The Miller Basis, Lemma 2.20 의 증명, Remark 2.21, p.20–21, Remark 2.25, p.22; 2.8절 Exercises, 연습문제 2.6, p.33"
    checked: original
    note: "(2)의 진술의 근거이고, 상수항을 맞춘 단항식을 빼고 ∆ 로 나누는 귀납도 같다. 일차독립은 길이 다르다. 출처는 관계식을 G₆ 의 거듭제곱으로 나누어 G₄³/G₆² 이 상수가 된다는 모순을 얻고, 이 항목은 쌍의 개수가 차원과 같다는 것으로 끝낸다. Example 2.19 는 M₂₄ 의 기저 E₄⁶, E₄³E₆², E₆⁴ 의 처음 계수를 적는다. Lemma 2.20 의 증명도 𝚫 의 거듭제곱에 𝐄₄ 와 𝐄₆ 의 거듭제곱을 곱해 시작하는 차수가 서로 다른 기저를 만드는데, 𝐄₆² 을 쓰고 첨점 형식의 공간에서 한다. (4)는 𝐄₄³ 을 쓴다. Remark 2.21 은 계수가 모두 정수인 형식이 그 기저의 정수 계수 일차결합이라는 말이고, 둘째 확인 질문의 뒷부분과 닮았다. Remark 2.25 는 형식을 E₄ 와 E₆ 의 다항식으로 쓸 때 Lemma 2.20 의 증명에 나오는 기저로 계수를 q⁰ 부터 차례로 맞추라고 한다. 시작하는 차수가 서로 다른 기저를 쓴다는 점이 (4)와 같다. 연습문제 2.6 이 무게 28 의 예이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/GradedRing.lean:161 (exists_mem_range_coeff_zero_eq_one), 179 (directSum_of_mem_range), 200 (evalE₄E₆_surjective), 282–347 (나머지를 쓰는 보조정리들), 349 (evalE₄E₆_injective), 360 (algebraicIndependent_E₄_E₆)"
    checked: original
    note: "생성한다는 것의 증명이 같다. (3)의 뒷문장은 출처의 algebraicIndependent_E₄_E₆ 과 같은 내용이다. 출처는 두 변수의 다항식을 (X₀³ − X₁²)/1728 로 나눈 나머지를 써서 직접 증명하고, 이 항목은 (2)와 무게가 다른 형식의 합에 관한 문장에서 얻는다."
  - ref: cohen-introduction-modular-forms
    loc: "2절 Elliptic Functions, Proposition 2.4 뒤의 글, p.8; 3.2절 Basic Results, Corollary 3.7, p.12; 3.4절 Fourier Expansions, p.17"
    checked: original
    note: "출처는 (2)를 M∗(Γ) = C[G₄, G₆] 으로 적는다. 예 '$\\mathbf{E}_{12}$를 $\\mathbf{E}_4^3$과 $\\mathbf{E}_6^2$으로'의 등식은 p.17 에 있다. p.8 은 ℘ 함수의 미분방정식에서 얻은 점화식으로 G₁₂ = (18G₄³ + 25G₆²)/143 을 적고, G_{2k} 가 G₄ 와 G₆ 의 유리수 계수 다항식이라고 말한다. 같은 예를 다른 길로 얻은 것이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Theorem 2, p.7–8; 1.6절 Exercises, 연습문제 4, p.21"
    checked: original
    note: "생성한다는 것을 같은 귀납으로 보이고, 𝐄₄ 와 𝐄₆ 의 대수적 독립을 연습문제 4 로 남긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$, $\mathbf{E}_6$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]]의 것이다. $\mathbf{M}_k$는 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbb{C}$ 위의 벡터공간이고, 함수의 곱과 거듭제곱은 그 항목의 뜻이다. 기저와 빈 열은 [[basis-over-a-field|체 위의 기저와 좌표]], $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]], 유한집합과 원소의 개수 $|P|$는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다.

$0$ 이상인 짝수 $k$에 대하여 $4a + 6b = k$인 $0$ 이상인 정수의 순서쌍 $(a, b)$ 전체의 집합을 $P_k$로 쓴다.

1. (쌍의 개수) $P_k$는 유한집합이고 $|P_k| = \dim_{\mathbb{C}} \mathbf{M}_k$이다. 특히 $P_2 = \emptyset$이고, $k \ne 2$이면 $P_k \ne \emptyset$이다.
2. (기저) $k$가 $0$ 이상인 짝수라 하고 $P_k$의 원소를 $b$가 커지는 차례로 $(a_1, b_1), \dots, (a_d, b_d)$라 하자. 여기서 $d = |P_k|$이다. $j$번째 항이 $\mathbf{E}_4^{a_j}\mathbf{E}_6^{b_j}$인 길이 $d$인 열은 $\mathbf{M}_k$의 기저이다. 곧 모든 $f \in \mathbf{M}_k$에 대하여
   $$
   f = \sum_{j=1}^{d} c_j\,\mathbf{E}_4^{a_j}\mathbf{E}_6^{b_j}
   $$
   인 복소수 $c_1, \dots, c_d$가 있고 하나뿐이다. $k = 2$이면 이 열은 빈 열이고 $k = 0$이면 상수함수 $1$ 하나이다.
3. (무게가 섞인 관계) $K$가 $0$ 이상인 정수이고 $0 \le k \le K$인 정수 $k$마다 $f_k \in \mathbf{M}_k$가 정해져 있으며 $\sum_{k=0}^{K} f_k$가 영함수이면, 모든 $f_k$가 영함수이다. 따라서 $M$이 $0$ 이상인 정수이고 $0 \le a \le M$, $0 \le b \le M$인 정수의 쌍마다 복소수 $c_{a,b}$가 정해져 있으며
   $$
   \sum_{a=0}^{M} \sum_{b=0}^{M} c_{a,b}\,\mathbf{E}_4^a\,\mathbf{E}_6^b
   $$
   이 영함수이면, 모든 $c_{a,b}$가 $0$이다.
4. (무게가 $12$의 배수일 때의 다른 기저) $m$이 $0$ 이상인 정수라 하자. $0 \le a \le m$인 정수 $a$에서 $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a} \in \mathbf{M}_{12m}$이고, 그 $\infty$에서의 차수는 $m - a$, $q^{m-a}$의 계수는 $1$이다. $j$번째 항이 $\mathbf{E}_4^{3(j-1)}\mathbf{\Delta}^{m-j+1}$인 길이 $m + 1$인 열은 $\mathbf{M}_{12m}$의 기저이다. 곧 모든 $f \in \mathbf{M}_{12m}$에 대하여
   $$
   f = \sum_{a=0}^{m} c_a\,\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}
   $$
   인 복소수 $c_0, \dots, c_m$이 있고 하나뿐이다. 이때 $c_m = f(\infty)$이다.
:::

:::english
$\mathbf{M}_k$ is that of the entry on modular forms and cusp forms, the normalized Eisenstein series $\mathbf{E}_4$, $\mathbf{E}_6$ are those of the entry on the $q$-expansion of Eisenstein series, and the function $\mathbf{\Delta}$ is that of the entry on the modular discriminant. By (1) of the entry on spaces and products of modular forms, $\mathbf{M}_k$ is a vector space over $\mathbb{C}$; products and powers of functions are meant as in that entry. Bases and the empty sequence are those of the entry on bases and coordinates over a field, $\dim_{\mathbb{C}}$ that of the entry on dimension over a field, and finite sets with the number of elements $|P|$ those of the entries on finite sets and on the uniqueness of the number of elements.

For an even integer $k \ge 0$, let $P_k$ denote the set of all ordered pairs $(a, b)$ of integers $\ge 0$ with $4a + 6b = k$.

1. (Number of pairs) $P_k$ is a finite set and $|P_k| = \dim_{\mathbb{C}} \mathbf{M}_k$. In particular $P_2 = \emptyset$, and $P_k \ne \emptyset$ if $k \ne 2$.
2. (Basis) Let $k \ge 0$ be an even integer and let $(a_1, b_1), \dots, (a_d, b_d)$ be the elements of $P_k$ in order of increasing $b$, where $d = |P_k|$. The sequence of length $d$ whose $j$th term is $\mathbf{E}_4^{a_j}\mathbf{E}_6^{b_j}$ is a basis of $\mathbf{M}_k$. That is, for every $f \in \mathbf{M}_k$ there are complex numbers $c_1, \dots, c_d$, and only one choice of them, with
   $$
   f = \sum_{j=1}^{d} c_j\,\mathbf{E}_4^{a_j}\mathbf{E}_6^{b_j}.
   $$
   For $k = 2$ this is the empty sequence, and for $k = 0$ it consists of the constant function $1$ alone.
3. (Relations of mixed weight) Let $K \ge 0$ be an integer and let $f_k \in \mathbf{M}_k$ be given for each integer $k$ with $0 \le k \le K$. If $\sum_{k=0}^{K} f_k$ is the zero function, then every $f_k$ is the zero function. Hence, if $M \ge 0$ is an integer, a complex number $c_{a,b}$ is given for each pair of integers with $0 \le a \le M$, $0 \le b \le M$, and
   $$
   \sum_{a=0}^{M} \sum_{b=0}^{M} c_{a,b}\,\mathbf{E}_4^a\,\mathbf{E}_6^b
   $$
   is the zero function, then every $c_{a,b}$ is $0$.
4. (Another basis when the weight is a multiple of $12$) Let $m \ge 0$ be an integer. For an integer $a$ with $0 \le a \le m$, $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a} \in \mathbf{M}_{12m}$, its order at infinity is $m - a$, and its coefficient of $q^{m-a}$ is $1$. The sequence of length $m + 1$ whose $j$th term is $\mathbf{E}_4^{3(j-1)}\mathbf{\Delta}^{m-j+1}$ is a basis of $\mathbf{M}_{12m}$. That is, for every $f \in \mathbf{M}_{12m}$ there are complex numbers $c_0, \dots, c_m$, and only one choice of them, with
   $$
   f = \sum_{a=0}^{m} c_a\,\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}.
   $$
   In this case $c_m = f(\infty)$.
:::

## 직관

$\mathbf{E}_4$와 $\mathbf{E}_6$을 곱하면 무게가 더해지므로, 무게 $k$인 형식은 $4a + 6b = k$인 쌍의 수만큼 바로 만들 수 있습니다. 이 정리는 그것이 전부라고 말합니다. 무게가 아무리 커도 새로운 재료가 필요하지 않습니다. $\mathbf{\Delta}$도, 무게가 큰 아이젠슈타인 급수도 $\mathbf{E}_4$와 $\mathbf{E}_6$의 식입니다.

까닭은 앞에서 본 두 단계에 있습니다. 형식 $f$에서 상수항이 $1$인 $\mathbf{E}_4^a\mathbf{E}_6^b$의 알맞은 배수를 빼면 첨점 형식이 되고, 첨점 형식은 $\mathbf{\Delta}$로 나누어 무게를 줄일 수 있습니다. $1728\,\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2$이므로 다시 곱해도 $\mathbf{E}_4$와 $\mathbf{E}_6$의 식입니다.

기저 사이에 군더더기가 없다는 것은 개수로 압니다. 차원과 꼭 같은 수의 원소가 공간을 생성하면 그 사이에 관계가 있을 자리가 없습니다.

(4)의 기저는 $\infty$에서의 모양을 보기에 좋습니다. 각 원소의 $q$-전개가 서로 다른 거듭제곱에서 시작하므로, 계수를 앞에서부터 하나씩 읽어 나가면 $c_m, c_{m-1}, \dots$이 차례로 정해집니다.

## 증명

"차원 (n)"은 [[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 번호이다.

:::idea
쌍의 개수가 차원과 똑같은 점화식을 만족한다. 그래서 생성한다는 것만 보이면 기저가 된다. 생성은 상수항을 지우고 $\mathbf{\Delta}$로 나누는 귀납이다.
:::

:::hint
$(a, b) \in P_k$이면 $(a, b + 2) \in P_{k+12}$이다. $P_{k+12}$에서 이런 꼴이 아닌 쌍은 몇 개인가?
:::

:::hint
(3)의 앞부분에는 점 $-1/(z + n)$에서의 값을 $n$을 바꾸어 가며 본다.
:::

:::proof
**1의 증명.** $(a, b) \in P_k$이면 $0 \le a \le k$이고 $0 \le b \le k$이므로 $P_k$는 유한집합이다. $k < 12$인 짝수에서 $P_0 = \{(0, 0)\}$, $P_2 = \emptyset$, $P_4 = \{(1, 0)\}$, $P_6 = \{(0, 1)\}$, $P_8 = \{(2, 0)\}$, $P_{10} = \{(1, 1)\}$이고, 개수는 차원 (4)의 표의 값과 같다.

이제 $k$가 $0$ 이상인 짝수라 하고 $|P_{k+12}| = |P_k| + 1$임을 보인다. $(a, b)$에서의 값이 $(a, b + 2)$인 함수는 $P_k$에서 $\{(a, b) \in P_{k+12} : b \ge 2\}$로의 전단사이다. $P_{k+12}$의 나머지 원소는 $b = 0$이거나 $b = 1$인 것이다. $k + 12$가 $4$의 배수이면 $b = 0$에서 $a = \frac{k + 12}{4}$ 하나가 있고, $b = 1$에서는 $4a = k + 6$인 정수 $a$가 없다($k + 6$은 $4$의 배수에서 $6$을 뺀 수이다). $k + 12$가 $4$의 배수가 아닌 짝수이면 $b = 0$에서는 없고, $k + 6$이 $4$의 배수이므로 $b = 1$에서 $a = \frac{k + 6}{4}$ 하나가 있다. 어느 쪽이든 정확히 하나이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|P_{k+12}| = |P_k| + 1$이다. 차원 (2)에 의해 $\dim_{\mathbb{C}} \mathbf{M}_k$도 같은 점화식을 만족하므로 [[strong-induction|강한 귀납법]]으로 $|P_k| = \dim_{\mathbb{C}} \mathbf{M}_k$이다. 차원 (3)에 의해 이 수가 $0$인 것은 $k = 2$일 때뿐이다($k \equiv 2 \pmod{12}$이고 $\lfloor k/12 \rfloor = 0$이어야 한다).

**2의 증명.** 쌍 $(a, b)$에서 $b$가 정해지면 $a$도 정해지므로 $b$가 커지는 차례로 늘어놓을 수 있다. $\mathbf{E}_4^a\mathbf{E}_6^b \in \mathbf{M}_{4a+6b}$이고 상수항은 $1$이다([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)).

먼저 이 열이 $\mathbf{M}_k$를 생성함을 $k$에 대한 강한 귀납법으로 보인다. $k = 2$이면 $\mathbf{M}_2$는 영공간이고([[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (4)) 빈 열이 생성한다. $k \ne 2$라 하고 $f \in \mathbf{M}_k$라 하자. (1)에 의해 $P_k$의 원소 $(a, b)$가 있다. $g = f - f(\infty)\,\mathbf{E}_4^a\mathbf{E}_6^b$은 $\mathbf{M}_k$의 원소이고 상수항이 $0$이므로 $g \in \mathbf{S}_k$이다. $k < 12$이면 $g$는 영함수이다(작은 무게의 모듈러 형식의 (2)). $k \ge 12$이면 [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (1)에 의해 $g = \mathbf{\Delta}h$인 $h \in \mathbf{M}_{k-12}$가 있고, 귀납 가정에 의해 $h$는 $(a', b') \in P_{k-12}$인 $\mathbf{E}_4^{a'}\mathbf{E}_6^{b'}$들의 일차결합이다. [[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (1)에 의해
$$
\begin{aligned}
&\mathbf{\Delta}\,\mathbf{E}_4^{a'}\mathbf{E}_6^{b'} \\
&\quad = \frac{1}{1728}\bigl(\mathbf{E}_4^{a'+3}\mathbf{E}_6^{b'} \\
&\qquad\quad - \mathbf{E}_4^{a'}\mathbf{E}_6^{b'+2}\bigr)
\end{aligned}
$$
이고 $(a' + 3, b')$과 $(a', b' + 2)$는 $P_k$의 원소이다. 따라서 $g$도 $f$도 진술의 열의 일차결합이다.

이 열의 길이는 (1)에 의해 $d = \dim_{\mathbb{C}} \mathbf{M}_k$이다. 생성하는 열에는 기저인 부분열이 있고([[basis-over-a-field|체 위의 기저와 좌표]]의 (6)) 그 길이는 $d$이므로([[dimension-over-a-field|체 위의 차원]]의 (4)), 그 부분열은 열 자신이다(체 위의 기저와 좌표의 (5)의 (ii)). 따라서 이 열은 기저이다.

**3의 증명.** $z \in \mathfrak{H}$를 하나 잡는다. $n$이 $0$ 이상인 정수이면 $z + n \in \mathfrak{H}$이고, 모듈러 형식의 두 등식에 의해 $f_k\bigl(-1/(z + n)\bigr) = (z + n)^k f_k(z + n) = (z + n)^k f_k(z)$이다. 이것을 $0 \le k \le K$에 걸쳐 더하면
$$
\sum_{k=0}^{K} f_k(z)\,(z + n)^k = 0
$$
이다. 곧 계수가 $f_0(z), \dots, f_K(z)$인 [[complex-polynomial-function|복소 다항함수]] $p$는 모든 $n$에서 $p(z + n) = 0$이다. $p$가 영함수가 아니라 하자. $\deg p = 0$이면 $p$의 값은 $0$이 아닌 상수이므로 모순이다. $\deg p \ge 1$이면 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 (3)의 (i)과 (1)의 (iii)에 의해 실수 $R$이 있어 $|w| \ge R$이면 $|p(w)| \ge 1$이다. $|z + n| \ge n - |z|$이므로 $n \ge R + |z|$이면 $|p(z + n)| \ge 1$이 되어 모순이다. 따라서 $p$는 영함수이고, 그 항목의 (2)의 (i)에 의해 모든 $k$에서 $f_k(z) = 0$이다. $z$는 아무 점이었으므로 모든 $f_k$가 영함수이다.

뒷문장에서는 $K = 10M$으로 두고, $0 \le k \le K$마다 $4a + 6b = k$인 항의 합을 $f_k$라 한다(그런 쌍이 없으면 영함수). $f_k \in \mathbf{M}_k$이고 이들의 합이 영함수이므로 모든 $f_k$가 영함수이고, (2)의 유일성에 의해 모든 계수 $c_{a,b}$가 $0$이다.

**4의 증명.** $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$의 무게는 $12a + 12(m - a) = 12m$이다. [[modular-discriminant|모듈러 판별식]]의 (2)의 함수 $V$로 쓰면 $\mathbf{\Delta} = qV$, $V(\infty) = 1$이므로 이 함수는 $q^{m-a}\bigl(\mathbf{E}_4^{3a}V^{m-a}\bigr)$이고 괄호 안의 함수의 상수항은 $1$이다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (4)에 의해 $n < m - a$에서 $n$번째 계수는 $0$이고 $(m - a)$번째 계수는 $1$이다.

열이 일차독립임을 보인다. $\sum_{a=0}^{m} c_a\,\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$가 영함수이고 $c_a \ne 0$인 $a$가 있다고 하자. 그런 $a$ 가운데 가장 큰 것을 $a_0$이라 하면, $a < a_0$인 항에는 $q^{m-a_0}$의 항이 없으므로 이 합의 $q^{m-a_0}$의 계수는 $c_{a_0} \ne 0$이다. 모순이다. 열의 길이 $m + 1$은 차원 (3)에 의해 $\dim_{\mathbb{C}} \mathbf{M}_{12m}$과 같다. 이 열이 $\mathbf{M}_{12m}$을 생성하지 않으면 벡터를 하나 덧붙여 길이 $m + 2$인 일차독립인 열을 얻는데([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (ii)) 이것은 체 위의 차원의 (5)의 (i)에 어긋난다. 따라서 기저이다. $a < m$인 항의 상수항은 $0$이고 $\mathbf{E}_4^{3m}$의 상수항은 $1$이므로 $c_m = f(\infty)$이다.
:::

## 예시와 반례

:::example[$\mathbf{E}_{12}$를 $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$으로]
$P_{12} = \{(3, 0), (0, 2)\}$이므로 (2)에 의해 $\mathbf{E}_{12} = c_1\,\mathbf{E}_4^3 + c_2\,\mathbf{E}_6^2$인 두 수가 있습니다. 상수항과 $q$의 계수를 견주면
$$
\begin{gathered}
c_1 + c_2 = 1, \\
720c_1 - 1008c_2 = \frac{65520}{691}
\end{gathered}
$$
이고([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)와 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)), 풀면 $c_1 = \frac{441}{691}$, $c_2 = \frac{250}{691}$입니다. 곧
$$
691\,\mathbf{E}_{12} = 441\,\mathbf{E}_4^3 + 250\,\mathbf{E}_6^2
$$
입니다.
:::

:::counterexample[$\mathbf{E}_6$ 대신 $\mathbf{E}_8$을 쓰기]
$\mathbf{E}_4$와 $\mathbf{E}_8$로는 기저를 만들지 못합니다. $\mathbf{E}_8 = \mathbf{E}_4^2$이므로([[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)) 무게 $8$에서 $\mathbf{E}_4^2$과 $\mathbf{E}_8$은 일차종속이고, 두 함수의 거듭제곱의 곱은 무게가 모두 $4$의 배수라 $\mathbf{M}_6$의 원소 $\mathbf{E}_6$을 만들 수 없습니다.
:::

## 확인 질문

:::check[$\dim_{\mathbb{C}} \mathbf{M}_{36}$을 쌍을 세어 구하면?]
$4a + 6b = 36$인 쌍은 $(9, 0)$, $(6, 2)$, $(3, 4)$, $(0, 6)$이므로 $4$입니다. 차원 공식의 $\lfloor 36/12 \rfloor + 1 = 4$와 같습니다.
:::

:::check[$f \in \mathbf{M}_k$의 $q$-전개의 계수가 모두 정수이면 (2)의 $c_1, \dots, c_d$도 정수인가?]
아닙니다. $\mathbf{\Delta}$의 계수는 모두 정수이지만 $\mathbf{\Delta} = \frac{1}{1728}\mathbf{E}_4^3 - \frac{1}{1728}\mathbf{E}_6^2$입니다. (4)의 기저에서는 $\mathbf{E}_4$와 $\mathbf{\Delta}$의 계수가 정수이고 시작하는 계수가 $1$이므로, 계수를 앞에서부터 견주어 $c_m, c_{m-1}, \dots, c_0$이 차례로 정수임을 알 수 있습니다.
:::
