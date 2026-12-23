---
title: 다섯 변수 이상의 하세–민코프스키 정리
title_en: The Hasse–Minkowski Theorem in Five or More Variables
aliases: [다섯 변수 이상 이차형식의 국소–대역 원리, Hasse–Minkowski theorem in five or more variables, rank lowering induction]
kind: theorem
field: number-theory
msc: ["11E12", "11E20"]
level: undergrad
summary: 계수가 0 이 아닌 유리수이고 변수가 다섯 이상인 대각형이 모든 곳에서 국소 등방이면 유리수에서도 등방이다. 처음 두 변수의 값을 알맞은 유리수 하나로 고정해 변수를 하나 줄이는 귀납으로 증명하고, 귀납의 바탕은 네 변수의 정리이다.
proof: full
requires: [prime-number, mathematical-induction, rational-numbers-field, square-root-exists, p-adic-numbers, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, isotropic-quadratic-form, hyperbolic-plane, represented-values-and-isotropy, common-values-of-two-binary-forms, locally-isotropic-everywhere, prime-with-prescribed-local-classes, hasse-minkowski-for-four-variables, rational-values-near-local-values]
sources:
  - ref: hasse-principle-blueprint
    loc: "Hasse--Minkowski 절, Lemma isotr_of_five_le_rk 와 증명, blueprint/src/quadratic_forms.tex:466–483"
    checked: original
    note: "출처도 처음 두 변수의 h 와 나머지의 g 로 나누고, 유한 개의 곳에서 함께 나타내는 값에 맞춘 유리수 c 를 h 의 값으로 얻어, 변수가 하나 적은 cZ² − g 에 귀납 가정을 쓴다. 이 항목의 길과 같다. 출처의 유한집합은 ∞, 2 와, i ≥ 3 인 계수 a_i 어느 것에서든 지수가 0 이 아닌 소수로 이루어진다. 이 항목은 g 의 처음 세 계수만 본다. 그 밖의 소수에서 출처는 g 의 행렬식이 가역원이고 불변량이 1 이라는 것을 쓰고, 이 항목은 세 변수의 가역원 계수의 정리를 쓴다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "diagonal_hm_ge_four, diagonal_hm_five_le, HasseMinkowski/HighRank.lean:773–927; exists_local_common_value, 299–327; smallPrimes, 403–409"
    checked: original
    note: "네 변수의 정리를 가정으로 두고 변수가 넷 이상인 경우를 귀납으로 증명하는 형식 증명이다. 귀납의 짜임이 이 항목과 같다. 출처의 유한집합은 2 와, 나머지 변수의 계수 어느 것이든 분자나 분모를 나누는 소수로 이루어진다. 마지막에 줄인 이차형식의 값이 0 인 벡터에서 첫 좌표가 0 인 경우와 아닌 경우를 나누어, 원래의 이차형식의 값이 0 인 벡터를 적는다. 이 항목의 증명 끝의 식과 같다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1 의 증명의 n > 4 인 부분, p.74–75"
    checked: original
    note: "출처도 두 차원의 U 와 나머지 W 로 나누어 차원에 대한 귀납을 한다. 출처의 유한집합 T 는 W 가 비등방인 곳 전체이고, 그것이 유한하다는 것을 극대 격자가 거의 모든 곳에서 유니모듈러라는 사실에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]], "모든 곳에서 국소 등방"은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다.

$n \ge 5$이고 $a_1, \dots, a_n$이 $0$이 아닌 [[rational-numbers-field|유리수]]라 하자. $\mathsf{q}[a_1, \dots, a_n]$이 $\mathbb{Q}$에서 등방인 것은 정확히 모든 곳에서 국소 등방일 때이다.
:::

:::english
Diagonal forms $\mathsf{q}[a_1, \dots, a_n]$, the word isotropic, and "everywhere locally isotropic" are those of the entries on diagonalization, on isotropic forms, and on everywhere locally isotropic forms.

Let $n \ge 5$ and let $a_1, \dots, a_n$ be nonzero rational numbers. Then $\mathsf{q}[a_1, \dots, a_n]$ is isotropic over $\mathbb{Q}$ if and only if it is everywhere locally isotropic.
:::

## 직관

변수를 하나 줄이는 방법은 처음 두 변수를 유리수로 고정하는 것입니다. $ax^2 + by^2 = g(w)$에서 $x$, $y$를 정하면 왼쪽은 수 $e$가 되고, 남는 물음은 $e$를 $g$가 나타내는가입니다. 이것은 $\mathsf{q}[e, -c_1, \dots, -c_m]$이 등방인가라는, 변수가 하나 적은 물음입니다.

$x$, $y$를 아무렇게나 고정하면 안 됩니다. 원래의 식이 모든 곳에서 풀려도 줄인 식은 어느 곳에서 막힐 수 있습니다. 예시에 그런 경우가 있습니다. 그래서 곳마다 $h = \mathsf{q}[a, b]$와 $g$가 함께 나타내는 값을 먼저 보고, 그 값들과 같은 종류인 $h$의 유리수 값을 [[rational-values-near-local-values|국소에서 나타내는 값 가까이의 유리수 값]]으로 얻습니다.

이때 맞출 소수가 유한 개여야 합니다. $g$의 변수가 셋 이상이라는 것이 여기에 쓰입니다. $g$의 처음 세 계수를 나누지 않는 홀수인 소수에서는 $g$가 이미 등방이고, 등방이면 모든 수를 나타내므로 $e$가 무엇이든 괜찮습니다. 네 변수에서는 $g$의 변수가 둘이라 이 논법이 통하지 않습니다. 네 변수의 정리를 [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]와 곱 공식으로 따로 증명한 까닭입니다.

## 증명

:::idea
변수의 개수에 대한 귀납이다. 바탕은 네 변수의 정리이다. $f = \mathsf{q}[a, b, -c_1, \dots, -c_m]$을 $h = \mathsf{q}[a, b]$와 $g = \mathsf{q}[c_1, \dots, c_m]$으로 나누고, $\mathbb{R}$와 $2$, $c_1c_2c_3$을 나누는 소수에서 $h$와 $g$가 함께 나타내는 값을 잡는다. 그 종류와 부호를 갖는 유리수 $e = h(x, y)$를 얻어 $\mathsf{q}[c_1, \dots, c_m, -e]$에 귀납 가정을 쓴다.
:::

:::hint
$\mathsf{q}[c_1, \dots, c_m, -e]$의 변수는 $n - 1$개입니다. 이것이 모든 곳에서 국소 등방이려면 $e$는 각 곳에서 어떤 수여야 합니까?
:::

:::hint
$p$가 홀수이고 $c_1c_2c_3$을 나누지 않으면 $g$는 $\mathbb{Q}_p$에서 등방입니다. 비퇴화이고 등방인 이차형식은 어떤 값을 나타냅니까?
:::

:::proof
$\mathbb{Q}$에서 등방이면 모든 곳에서 국소 등방인 이차형식의 (1)의 (i)에 의해 모든 곳에서 국소 등방이다. 거꾸로를 증명하기 위해, $4$ 이상인 정수 $n$에 관한 다음 명제를 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

- (가) $a_1, \dots, a_n$이 $0$이 아닌 유리수이고 $\mathsf{q}[a_1, \dots, a_n]$이 모든 곳에서 국소 등방이면, $\mathsf{q}[a_1, \dots, a_n]$은 $\mathbb{Q}$에서 등방이다.

*바탕.* $n = 4$이면 [[hasse-minkowski-for-four-variables|네 변수의 하세–민코프스키 정리]]의 (2)이다.

*귀납 단계.* $n \ge 5$이고 (가)가 $n - 1$에서 성립한다고 하자. $n - 1 \ge 4$이다. $a_1, \dots, a_n$이 (가)의 가정을 만족한다고 하자.

첫째, 정수 계수로 고친다. $a_k = u_k/v_k$($u_k$, $v_k$는 $0$이 아닌 정수)로 쓰면 $a_kv_k^2 = u_kv_k$는 $0$이 아닌 정수이고, 이차형식의 대각화의 (4)의 (ii)에 의해 $\mathsf{q}[a_1v_1^2, \dots, a_nv_n^2]$은 $\mathsf{q}[a_1, \dots, a_n]$과 $\mathbb{Q}$ 위에서 [[equivalent-quadratic-forms|동치]]이다. 모든 곳에서 국소 등방인 이차형식의 (2)에 의해 이렇게 바꾸어도 $\mathbb{Q}$에서 등방인지와 각 곳에서 등방인지는 달라지지 않는다. 그러므로 처음부터 $a_1, \dots, a_n$이 정수라 해도 된다. $m = n - 2$라 하면 $m \ge 3$이다. $a = a_1$, $b = a_2$로, $1 \le j \le m$이면 $c_j = -a_{j+2}$로 두고
$$
\begin{aligned}
f &= \mathsf{q}[a, b, -c_1, \dots, -c_m], \\
h &= \mathsf{q}[a, b], \\
g &= \mathsf{q}[c_1, \dots, c_m]
\end{aligned}
$$
이라 하자. $f = \mathsf{q}[a_1, \dots, a_n]$이다.

둘째, 살필 소수를 정한다. $c_1c_2c_3$은 $0$이 아닌 정수이므로 그것을 나누는 [[prime-number|소수]]는 유한 개이다. $p_1 = 2$로 두고, $c_1c_2c_3$을 나누는 홀수인 소수를 작은 것부터 $p_2, \dots, p_s$로 늘어놓는다. 그런 소수가 없으면 $s = 1$이다.

셋째, 이 소수들과 $\mathbb{R}$에서 함께 나타내는 값을 정한다. $1 \le i \le s$라 하자. $f$가 [[p-adic-numbers|p진수체]] $\mathbb{Q}_{p_i}$에서 등방이므로 [[represented-values-and-isotropy|나타내는 값의 판정]]의 (3)에 의해 $h$와 $g$가 $\mathbb{Q}_{p_i}$에서 함께 나타내는 $0$이 아닌 수가 있다. 등방인 이차형식과 나타내는 값의 (2)에 의해 그것과 [[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]의 뜻으로 같은 종류인 수도 $h$와 $g$가 함께 나타내므로, 같은 항목의 (1)의 (ii)에 의해 $h$와 $g$가 함께 나타내는 $p_i$의 대표가 있다. 그 항목에 적힌 순서로 첫 번째 것을 $e_i$라 하자. $\mathbb{R}$에서도 $h$와 $g$가 함께 나타내는 $y_0 \ne 0$이 있고, $y_0$은 $\bigl(\sqrt{|y_0|}\bigr)^2$이거나 그것에 $-1$을 곱한 것이므로([[square-root-exists|제곱근의 존재]]) $h$와 $g$는 $1$을 함께 나타내거나 $-1$을 함께 나타낸다. $1$을 함께 나타내면 $\sigma = 1$, 아니면 $\sigma = -1$로 둔다.

넷째, $h$의 유리수 값을 잡는다. $h$는 모든 $i$에서 $\mathbb{Q}_{p_i}$에서 $e_i$를, $\mathbb{R}$에서 $\sigma$를 나타낸다. [[rational-values-near-local-values|국소에서 나타내는 값 가까이의 유리수 값]]의 (2)에 의해, $e = h(x, y) \ne 0$이고 $e$의 부호가 $\sigma$와 같으며 모든 $i$에서 $e$가 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류인 유리수 $x$, $y$가 있다.

다섯째, $g$가 모든 곳에서 $e$를 나타냄을 보인다. 곳은 다음 셋 가운데 하나이다.

- $\mathbb{R}$. $e/\sigma > 0$이므로 $e = \sigma\bigl(\sqrt{e/\sigma}\bigr)^2$이다. $g$가 $\sigma$를 나타내므로 등방인 이차형식과 나타내는 값의 (2)에 의해 $e$도 나타낸다.
- $1 \le i \le s$인 $\mathbb{Q}_{p_i}$. $g$가 $e_i$를 나타내고 $e$가 $e_i$와 같은 종류이므로 $g$는 $e$를 나타낸다.
- $p_1, \dots, p_s$ 어느 것과도 다른 소수 $p$의 $\mathbb{Q}_p$. $p$는 홀수이고 $c_1c_2c_3$을 나누지 않는다. $m \ge 3$이므로 모든 곳에서 국소 등방인 이차형식의 (7)의 (i)에 의해 $g$는 $\mathbb{Q}_p$에서 등방이다. 계수가 모두 $0$이 아니므로 $g$는 $\mathbb{Q}_p$ 위에서 비퇴화이다(이차형식의 대각화의 (1)의 (ii)). [[hyperbolic-plane|이차형식의 쌍곡평면]]의 (3)의 (iii)에 의해 $g$는 $\mathbb{Q}_p^{\times}$의 모든 원소를 나타내고, 특히 $e$를 나타낸다.

여섯째, 귀납 가정을 쓴다. 나타내는 값의 판정의 (2)를 각 곳에 쓰면, 계수가 모두 $0$이 아닌 $n - 1$개의 변수의 대각형 $\mathsf{q}[c_1, \dots, c_m, -e]$는 모든 곳에서 국소 등방이다. 귀납 가정에 의해 이것은 $\mathbb{Q}$에서 등방이다. 다시 나타내는 값의 판정의 (2)를 $\mathbb{Q}$에 쓰면 $g$는 $\mathbb{Q}$에서 $e$를 나타낸다. $h$도 $e = h(x, y)$를 나타내므로 나타내는 값의 판정의 (3)에 의해 $f$는 $\mathbb{Q}$에서 등방이다.

마지막 단계를 벡터로 적으면 다음과 같다. $w \in \mathbb{Q}^m$, $t \in \mathbb{Q}$이고 $(w, t) \ne (0, 0)$이며 $\mathsf{q}[c_1, \dots, c_m, -e]$의 $(w, t)$에서의 값이 $0$이라 하자. $g(w) = et^2$이다. $t \ne 0$이면 $g(t^{-1}w) = e$이므로 $f$는 $(x, y, t^{-1}w)$에서 $h(x, y) - g(t^{-1}w) = 0$이고, $e \ne 0$이므로 $(x, y) \ne (0, 0)$이다. $t = 0$이면 $w \ne 0$이고 $g(w) = 0$이므로 $f$는 $(0, 0, w)$에서 $0$이다.
:::

## 예시와 반례

:::example[x² + y² = 3z² + 3u² + 7v² 에서 변수 줄이기]
$h = \mathsf{q}[1, 1]$, $g = \mathsf{q}[3, 3, 7]$입니다. $c_1c_2c_3 = 63$이므로 살필 곳은 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_7$입니다.

가장 간단한 $h(1, 0) = 1$로 고정해 봅시다. 남는 이차형식은 $\mathsf{q}[3, 3, 7, -1]$이고, 이것은 $\mathbb{Q}_2$에서 비등방입니다. [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (1)을 $\mathsf{q}[3, 3]$과 $\mathsf{q}[-7, 1]$에 쓰면, 네 수의 곱 $-63$은 $1$과 법 $8$로 합동이어서 $\mathbb{Q}_2$의 제곱이고, $(3, 3)_2 = -1$이고 $(-7, 1)_2 = 1$로 다르기 때문입니다. 그래서 $1$은 쓸 수 없습니다.

$h(1, 3) = 10$으로 고정하면 남는 이차형식은 $\mathsf{q}[3, 3, 7, -10]$입니다. $3 + 7 = 10$이므로 $(1, 0, 1, 1)$에서 값이 $0$입니다. 따라서 $1^2 + 3^2 = 3 \cdot 1^2 + 3 \cdot 0^2 + 7 \cdot 1^2$입니다. 증명의 넷째 단계는 이런 값이 언제나 있다는 것을 말해 줍니다.
:::

:::example[증명 끝에서 t = 0 인 경우]
$f = \mathsf{q}[1, 1, -1, 1, -5]$이면 $c_1 = 1$, $c_2 = -1$, $c_3 = 5$입니다. $g = \mathsf{q}[1, -1, 5]$는 스스로 등방이어서, $e$가 무엇이든 $\mathsf{q}[1, -1, 5, -e]$는 $(1, 1, 0, 0)$에서 값이 $0$입니다. 이때 $t = 0$이고, $f$의 값이 $0$인 벡터로 $(0, 0, 1, 1, 0)$을 얻습니다. $x$와 $y$를 고른 수고는 쓰이지 않습니다.
:::

:::counterexample[남는 변수가 둘일 때]
$n = 4$이면 $g = \mathsf{q}[c_1, c_2]$이고, 계수를 나누지 않는 소수에서 $g$가 등방이라는 말이 깨집니다. $g = \mathsf{q}[1, 1]$은 $\mathbb{Q}_3$에서 비등방이고 $3$을 나타내지 않습니다. $h$의 값 $e$에 새로운 소수 $3$이 한 번 들어 있으면 $\mathbb{Q}_3$에서 막힙니다. 이 귀납은 네 변수에서 시작할 수 없고, 네 변수의 정리를 바탕으로 삼아야 합니다.
:::

## 확인 질문

:::check[$a$나 $b$를 나누지만 $2$도 아니고 $c_1c_2c_3$도 나누지 않는 소수 $p$를 왜 살피지 않아도 됩니까?]
다섯째 단계에서 필요한 것은 $g$가 $\mathbb{Q}_p$에서 $e$를 나타내는 것뿐이고, $h$는 유리수 $x$, $y$에서 이미 $e$를 값으로 갖습니다. $p$가 $c_1c_2c_3$을 나누지 않는 홀수인 소수이면 $g$가 $\mathbb{Q}_p$에서 등방이므로 $e$가 무엇이든 나타냅니다.
:::

:::check[$f$가 $\mathbb{Q}_p$에서 등방이라는 가정은 $p_1, \dots, p_s$가 아닌 소수 $p$에서도 쓰였습니까?]
쓰이지 않았습니다. 그 소수에서는 $g$가 등방이므로 $f$도 저절로 등방입니다. 모든 곳에서 국소 등방인 이차형식의 (7)의 (i)이 말하는 것과 같습니다.
:::
