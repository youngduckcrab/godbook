---
title: 유리수 위의 동치의 국소–대역 원리
title_en: The Local–Global Principle for Equivalence over the Rational Numbers
aliases: [약한 하세–민코프스키 정리, 유리수 위의 이차형식의 동치, weak Hasse–Minkowski theorem, rational equivalence of quadratic forms]
kind: theorem
field: number-theory
msc: ["11E12"]
level: undergrad
summary: 유리수 계수의 두 이차형식이 유리수 위에서 동치인 것은 정확히 실수 위에서 동치이고 모든 소수의 p진수 위에서 동치일 때이다. 두 이차형식이 함께 나타내는 유리수를 하세–민코프스키 정리로 찾고, 그 계수를 비트의 소거 정리로 지우며 변수의 개수를 줄인다. 퇴화하는 이차형식은 0 인 계수를 떼어 비퇴화인 경우로 옮긴다.
proof: full
requires: [characteristic-of-a-ring, field, mathematical-induction, prime-number, rational-numbers-field, p-adic-numbers, local-solvability, linear-maps-over-a-field, dimension-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, witt-cancellation-theorem, real-quadratic-forms-up-to-equivalence, classification-over-p-adic-numbers, locally-isotropic-everywhere, hasse-minkowski-theorem]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.2 와 증명, Corollary 6.4, p.75"
    checked: original
    note: "출처의 이름은 Weak Minkowski Hasse theorem 이다. 출처는 수체 F 위의 두 비퇴화 이차공간에 대하여, 모든 곳에서 하나가 다른 하나에 등거리로 들어가면 F 위에서도 그렇다는 것을 진술하고, 등거리 동형에 관한 문장을 특별한 경우로 덧붙인다. 이 항목의 (1)은 그 특별한 경우를 유리수체에서 적은 것이다. 공통으로 나타내는 값 하나를 떼어 내고 비트의 정리로 남은 부분을 옮기는 귀납의 길이 같다. 출처는 비트의 연장 정리를 쓰고 이 항목은 소거 정리를 쓴다. 출처의 진술은 비퇴화인 경우이다. 이 항목의 (1)은 퇴화하는 이차형식도 다루고, 그 경우를 (2)로 비퇴화인 경우에 옮긴다. Corollary 6.4 는 같은 정리를 비트 군에서 모든 곳의 비트 군으로 가는 준동형이 단사라는 말로 적는다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Remark 22, p.14"
    checked: original
    note: "출처는 유리수 위의 동치 문제가 실수체와 p진수체의 문제로 바뀐다고 설명하고, 하세–민코프스키 정리를 흔히 local-global principle 이라 부른다고 적는다. 증명은 다른 책을 가리킨다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, 첫 문단, p.6"
    checked: original
    note: "(1)에서 변수가 하나인 경우의 유리수 쪽 판정이다. 출처는 계수가 a 와 b 인 두 이차형식이 ab 가 제곱일 때에만 닮았다고 적는다. 출처의 낱말 similar 는 이 항목의 동치이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.1절 The Bruck-Ryser Theorem, Proposition 28 과 증명, p.16"
    checked: original
    note: "첫 벡터의 성분이 모두 1 이고 i 번째 벡터가 1 이 i − 1 개, 그다음 성분이 −i + 1 인 직교기저를 쓴다. 차원이 3 이면 (1, 1, 1), (1, −1, 0), (1, 1, −2) 이고, 예시 '계수 하나를 지우는 걸음: [2, 3, 6]과 [1, 1, 1]' 의 세 벡터와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$과 $n'$은 자연수이고 $q$는 $\mathbb{Q}^n$ 위의, $q'$은 $\mathbb{Q}^{n'}$ 위의 [[quadratic-form-over-a-field|이차형식]]이다. $q$와 $q'$은 퇴화해도 된다. $K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이고, $q_K$와 $q'_K$은 [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (5)의 이차형식이다. $q_K$와 $q'_K$이 $K$ 위에서 [[equivalent-quadratic-forms|동치]]일 때 $q$와 $q'$이 **$K$에서 동치**라 한다. 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다. 다음이 성립한다.

1. (동치의 국소–대역 원리) $q$와 $q'$이 $\mathbb{Q}$ 위에서 동치인 것은 정확히 $q$와 $q'$이 $\mathbb{R}$에서 동치이고 모든 소수 $p$에 대하여 $\mathbb{Q}_p$에서 동치일 때이다.
2. ($0$인 계수 떼기) $F$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $r, k \ge 1$이며 $a_1, \dots, a_r$, $b_1, \dots, b_r$이 $F$의 $0$이 아닌 원소라 하자. 뒤에 $0$이 $k$개 붙은 두 대각형
   $$
   \begin{gathered}
   \mathsf{q}[a_1, \dots, a_r, 0, \dots, 0], \\
   \mathsf{q}[b_1, \dots, b_r, 0, \dots, 0]
   \end{gathered}
   $$
   이 동치인 것은 정확히 $\mathsf{q}[a_1, \dots, a_r]$과 $\mathsf{q}[b_1, \dots, b_r]$이 동치일 때이다.
:::

:::english
Let $n$ and $n'$ be natural numbers, and let $q$ and $q'$ be quadratic forms on $\mathbb{Q}^n$ and $\mathbb{Q}^{n'}$. They may be degenerate. Let $K$ be $\mathbb{R}$ or $\mathbb{Q}_p$ for some prime number $p$, and let $q_K$ and $q'_K$ be the quadratic forms obtained by base change. When $q_K$ and $q'_K$ are equivalent over $K$, we say that $q$ and $q'$ are equivalent at $K$. The following hold.

1. (Local–global principle for equivalence) $q$ and $q'$ are equivalent over $\mathbb{Q}$ exactly when they are equivalent at $\mathbb{R}$ and at $\mathbb{Q}_p$ for every prime number $p$.
2. (Removing zero coefficients) Let $F$ be a field of characteristic different from $2$, let $r, k \ge 1$, and let $a_1, \dots, a_r$, $b_1, \dots, b_r$ be nonzero elements of $F$. The two diagonal forms $\mathsf{q}[a_1, \dots, a_r, 0, \dots, 0]$ and $\mathsf{q}[b_1, \dots, b_r, 0, \dots, 0]$ with $k$ zeros appended are equivalent exactly when $\mathsf{q}[a_1, \dots, a_r]$ and $\mathsf{q}[b_1, \dots, b_r]$ are equivalent.
:::

## 직관

두 이차형식이 $\mathbb{Q}$ 위에서 동치이려면 유리수를 성분으로 갖는 가역행렬로 하나를 다른 하나로 바꿀 수 있어야 합니다. 실수 위에서 바꾸는 행렬과 $\mathbb{Q}_2$ 위에서 바꾸는 행렬, $\mathbb{Q}_3$ 위에서 바꾸는 행렬이 저마다 있다고 해서 그것들을 이어 붙여 유리수 행렬 하나를 만들 방법은 보이지 않습니다. 이 정리는 그래도 유리수 행렬이 있다고 말합니다.

증명은 행렬을 이어 붙이지 않습니다. 하세–민코프스키 정리는 유리수 하나를 나타내는지에 관한 정리이므로, 동치 문제를 그 물음으로 바꿉니다. $q$가 나타내는 유리수 $e$를 하나 고르면 $q'$도 모든 곳에서 $e$를 나타내고, 따라서 유리수 위에서도 $e$를 나타냅니다. 두 이차형식에서 $ex_1^2$을 똑같이 떼어 낸 뒤, 남은 부분이 여전히 모든 곳에서 동치인지가 문제입니다. 비트의 소거 정리가 바로 그것을 보장합니다. 변수가 하나 남으면 유리수의 제곱에 관한 물음이 됩니다.

등방에 관한 하세–민코프스키 정리와 이 정리는 묻는 것이 다릅니다. 앞의 것은 이차형식 하나가 $0$이 아닌 벡터에서 값 $0$을 갖는지를, 이 정리는 이차형식 둘이 같은 것인지를 묻습니다. 이 정리는 등방에 관한 정리에서 따라 나오고, 이것을 약한 꼴이라 부르는 책이 있습니다.

## 증명

:::idea
(2)를 먼저 보인다. (1)은 (2)로 비퇴화인 대각형으로 옮긴 뒤 변수의 개수에 대한 귀납법을 쓴다. 한 변수는 [[local-solvability|국소에서 풀린다는 것]]의 (2)이고, 두 변수 이상에서는 함께 나타내는 유리수를 첫 계수로 만들어 지운다.
:::

:::hint
$q$가 $e$를 나타내면 $q'$이 모든 곳에서 $e$를 나타내는 까닭은 무엇인가요? 그다음에 어느 정리를 쓰면 $q'$이 $\mathbb{Q}$에서 $e$를 나타내나요?
:::

:::hint
(2)에서 동형사상 $F^{r+k} \to F^{r+k}$를 앞의 좌표 $r$개만 남겨 $F^r \to F^r$로 줄여 보세요. 줄인 사상이 단사임은 비퇴화라는 것에서 나옵니다.
:::

:::proof
"대각화의 ($n$)"은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], "옮기기의 ($n$)"은 [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]], "실수 분류의 ($n$)"은 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 번호이다.

**(2)의 증명.** $g = \mathsf{q}[a_1, \dots, a_r]$, $h = \mathsf{q}[b_1, \dots, b_r]$이라 하고, 뒤에 $0$을 $k$개 붙인 대각형을 차례로 $\tilde g$, $\tilde h$라 하자. $g$와 $h$가 동치이면 대각화의 (4)의 (iv)에 의해 $\tilde g$와 $\tilde h$는 동치이다.

거꾸로 $\tilde g$와 $\tilde h$가 동치라 하자. 동치는 대칭이므로 모든 $z \in F^{r+k}$에서 $\tilde h(Tz) = \tilde g(z)$인 동형사상 $T : F^{r+k} \to F^{r+k}$가 있다. $x \in F^r$의 뒤에 $0$을 $k$개 붙인 것을 $\iota(x) \in F^{r+k}$, $z \in F^{r+k}$의 처음 $r$개 좌표로 된 것을 $\pi(z) \in F^r$이라 하면 $\iota : F^r \to F^{r+k}$와 $\pi : F^{r+k} \to F^r$은 선형사상이다. $\tilde g(\iota(x)) = g(x)$이고, $\tilde h$의 뒤쪽 계수가 모두 $0$이므로 $\tilde h(z) = h(\pi(z))$이다. $S = \pi \circ T \circ \iota : F^r \to F^r$은 선형사상이고, 모든 $x \in F^r$에서
$$
\begin{aligned}
h(Sx) &= \tilde h(T\iota(x)) \\
&= \tilde g(\iota(x)) = g(x)
\end{aligned}
$$
이다. 이차형식의 동치의 (2)에 의해 모든 $x, y \in F^r$에서 $b_h(Sx, Sy) = b_g(x, y)$이다. $Sx = 0$이면 모든 $y$에서 $b_g(x, y) = 0$이고, $g$는 대각화의 (1)의 (ii)에 의해 [[nondegenerate-quadratic-form|비퇴화]]이므로 $x = 0$이다. 따라서 $S$는 단사이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 동형사상이다. $g$와 $h$는 동치이다.

**(1)의 증명.** $q$와 $q'$이 $\mathbb{Q}$ 위에서 동치이면 이차형식의 동치의 (3)의 (i)에 의해 $n = n'$이고, 옮기기의 (4)에 의해 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 동치이다.

거꾸로 $q$와 $q'$이 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 동치라 하자. $\mathbb{R}$에서 동치이므로 $n = n'$이다.

*비퇴화인 경우.* $q$와 $q'$이 비퇴화이면 $\mathbb{Q}$ 위에서 동치임을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다.

$n = 1$이라 하자. $q$와 $q'$은 $0$이 아닌 유리수 $a$, $a'$에 대한 $\mathsf{q}[a]$, $\mathsf{q}[a']$이다. $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$이면 $K$에서 동치이므로, 옮기기의 (3)과 대각화의 (4)의 (iii)에 의해 $a'/a$는 $K$의 원소의 제곱이다. 국소에서 풀린다는 것의 (2)에 의해 $a'/a = s^2$인 유리수 $s$가 있고 $s \ne 0$이다. 다시 대각화의 (4)의 (iii)에 의해 $q$와 $q'$은 $\mathbb{Q}$ 위에서 동치이다.

$n \ge 2$이고 변수가 $n - 1$개일 때 성립한다고 하자. $q$는 비퇴화이므로 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (4)에 의해 $q$가 $\mathbb{Q}$에서 나타내는 유리수 $e \ne 0$이 있다. [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 (1)의 (ii)에 의해 $q$는 모든 곳에서 $e$를 나타내고, $q'$도 모든 곳에서 $q$와 동치이므로 모든 곳에서 $e$를 나타낸다(등방인 이차형식과 나타내는 값의 (1)의 (ii)). [[hasse-minkowski-theorem|하세–민코프스키 정리]]의 (2)에 의해 $q'$은 $\mathbb{Q}$에서 $e$를 나타낸다. [[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (i)에 의해 $0$이 아닌 유리수 $c_2, \dots, c_n$, $c'_2, \dots, c'_n$이 있어 $\mathbb{Q}$ 위에서 $q$는 $\mathsf{q}[e, c_2, \dots, c_n]$과, $q'$은 $\mathsf{q}[e, c'_2, \dots, c'_n]$과 동치이다.

$K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$라 하자. 옮기기의 (4)와 동치의 추이에 의해 $\mathsf{q}[e, c_2, \dots, c_n]$과 $\mathsf{q}[e, c'_2, \dots, c'_n]$은 $K$에서 동치이다. [[witt-cancellation-theorem|비트의 소거 정리]]의 (1)을 $K$ 위에서 쓰면 $\mathsf{q}[c_2, \dots, c_n]$과 $\mathsf{q}[c'_2, \dots, c'_n]$도 $K$에서 동치이다. $K$는 아무 곳이나 되므로 귀납 가정에 의해 이 둘은 $\mathbb{Q}$ 위에서 동치이다. 대각화의 (4)의 (iv)에 의해 $\mathsf{q}[e, c_2, \dots, c_n]$과 $\mathsf{q}[e, c'_2, \dots, c'_n]$은 $\mathbb{Q}$ 위에서 동치이고, 따라서 $q$와 $q'$도 그렇다.

*일반의 경우.* 대각화의 (2)의 (ii)와 (4)의 (i)에 의해, $\mathbb{Q}$ 위에서 $q$는 $0$이 아닌 계수 $a_1, \dots, a_r$ 뒤에 $0$이 $n - r$개 붙은 대각형과, $q'$은 $0$이 아닌 계수 $b_1, \dots, b_{r'}$ 뒤에 $0$이 $n - r'$개 붙은 대각형과 동치이다($0 \le r, r' \le n$). 이 두 대각형도 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 동치이고, 둘이 $\mathbb{Q}$ 위에서 동치임을 보이면 된다. 실수 분류의 (1)에 의해 $r = n_+(q_{\mathbb{R}}) + n_-(q_{\mathbb{R}})$이고 $r' = n_+(q'_{\mathbb{R}}) + n_-(q'_{\mathbb{R}})$이다. $q$와 $q'$은 $\mathbb{R}$에서 동치이므로 실수 분류의 (3)에 의해 $r = r'$이다. $r = 0$이면 두 대각형은 같은 영함수이다. $r = n$이면 둘 다 비퇴화이고 앞의 경우에 의해 동치이다. $1 \le r < n$이라 하자. $K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$일 때 (2)를 $F = K$에 쓰면 $\mathsf{q}[a_1, \dots, a_r]$과 $\mathsf{q}[b_1, \dots, b_r]$은 $K$에서 동치이다. 둘은 비퇴화이므로 앞의 경우에 의해 $\mathbb{Q}$ 위에서 동치이고, (2)를 $F = \mathbb{Q}$에 쓰면 $0$을 붙인 두 대각형도 $\mathbb{Q}$ 위에서 동치이다.
:::

## 예시와 반례

:::example[계수 하나를 지우는 걸음: [2, 3, 6]과 [1, 1, 1]]
$q' = \mathsf{q}[2, 3, 6]$은 $1$을 나타냅니다.
$$
\begin{aligned}
&2\left(\tfrac{1}{2}\right)^2 + 3\left(\tfrac{1}{3}\right)^2 + 6\left(\tfrac{1}{6}\right)^2 \\
&\quad = \tfrac{1}{2} + \tfrac{1}{3} + \tfrac{1}{6} = 1
\end{aligned}
$$
그래서 $q'$은 어떤 유리수 $c$, $c'$에 대한 $\mathsf{q}[1, c, c']$과 동치입니다. 증명은 여기서 $1$을 지우고 $\mathsf{q}[c, c']$과 $\mathsf{q}[1, 1]$을 비교합니다. 이 경우에는 변수 바꾸기를 바로 적을 수도 있습니다. $\mathsf{q}[1, 1, 1]$에서 $(1, -1, 0)$, $(1, 1, 1)$, $(1, 1, -2)$는 둘씩 내적이 $0$이고 값이 차례로 $2$, $3$, $6$입니다. 이 세 벡터를 기저로 잡으면 $\mathsf{q}[2, 3, 6]$이 되므로 두 이차형식은 $\mathbb{Q}$ 위에서 동치입니다.
:::

:::example[퇴화하는 두 이차형식 비교하기]
$\mathbb{Q}^3$에서 값이 $(x + y)^2 + (y + z)^2$인 이차형식과 값이 $2x^2 + 2y^2$인 이차형식을 봅시다. 앞의 것에서 $u = x + y$, $v = y + z$, $w = z$로 놓으면 $x = u - v + w$, $y = v - w$이므로 가역인 변수 바꾸기이고, $\mathsf{q}[1, 1, 0]$과 동치입니다. 뒤의 것은 $\mathsf{q}[2, 2, 0]$입니다. (2)에 의해 $\mathsf{q}[1, 1]$과 $\mathsf{q}[2, 2]$만 비교하면 됩니다. $(1, 1)$과 $(1, -1)$에서 $x^2 + y^2$의 값이 $2$이고 두 벡터의 내적이 $0$이므로 둘은 동치입니다. 처음의 두 이차형식도 $\mathbb{Q}$ 위에서 동치입니다.
:::

:::counterexample[실수의 조건만 빠진 두 이차형식]
$\mathsf{q}[1, 1, 1, 1]$과 $\mathsf{q}[-1, -1, -1, -1]$은 모든 $\mathbb{Q}_p$에서 동치입니다. 차원이 같고 행렬식이 모두 $1$이며, 뒤의 것의 하세 불변량은 $(-1, -1)_p$ 여섯 개의 곱이라 $1$이기 때문입니다([[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 (1)). 그러나 하나는 양수만, 하나는 음수만 나타내므로 $\mathbb{Q}$ 위에서 동치가 아닙니다. (1)에서 $\mathbb{R}$의 조건을 뺄 수 없습니다.
:::

:::counterexample[실수에서만 같은 두 이차형식]
$\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$는 $\mathbb{R}$에서 동치입니다. 행렬식의 비 $2$가 유리수의 제곱이 아니므로 $\mathbb{Q}$ 위에서는 동치가 아닙니다. 막히는 곳의 하나는 $\mathbb{Q}_2$입니다. $2$에서 $2$의 지수가 홀수이므로 $2$는 $\mathbb{Q}_2$의 제곱도 아닙니다.
:::

## 확인 질문

:::check[증명의 귀납 단계에서 소거 정리를 쓰지 않으면 어디에서 막힙니까?]
$\mathsf{q}[c_2, \dots, c_n]$과 $\mathsf{q}[c'_2, \dots, c'_n]$이 모든 곳에서 동치라는 것을 알 수 없습니다. 아는 것은 앞에 $e$를 붙인 두 이차형식이 동치라는 것뿐입니다. 소거 정리 없이는 귀납 가정을 쓸 수 없습니다.
:::

:::check[이차형식 $q$가 모든 곳에서 $\mathsf{q}[1, -1]$과 동치이면 $q$에 대해 무엇을 말할 수 있습니까?]
(1)에 의해 $q$는 $\mathbb{Q}$ 위에서 $\mathsf{q}[1, -1]$과 동치입니다. 따라서 $q$는 두 변수의 비퇴화 이차형식이고 $\mathbb{Q}$에서 등방이며, $0$이 아닌 유리수를 모두 나타냅니다. $x^2 - y^2 = (x - y)(x + y)$에서 $x - y = 1$, $x + y = e$로 놓으면 $e$를 얻습니다.
:::
