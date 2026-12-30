---
title: 서수의 지수법칙
title_en: "Laws of Ordinal Exponentiation"
aliases: [서수의 거듭제곱의 법칙, 서수의 로그, laws of ordinal exponents, ordinal logarithm]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "서수의 거듭제곱에서 지수의 합은 곱으로, 지수의 곱은 거듭제곱의 거듭제곱으로 바뀐다는 것을 순서동형사상으로 증명하고, 밑이 2 이상이면 지수의 함수로서 정규함수라는 것과 0 이 아닌 서수를 밑의 가장 큰 거듭제곱으로 나누는 방법이 하나뿐이라는 것을 보인다."
requires: [ordinal-exponentiation, ordinal-multiplication, ordinal-division, ordinal-addition, self-pairing-set, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, normal-functions-on-well-ordered-sets, lexicographic-and-ordered-sum, order-preserving-map, counting-by-fibres, image-of-finite-set, subset-of-finite-set]
sources:
  - ref: mathlib4-set-theory
    loc: "isNormal_opow, opow_lt_opow_iff_right, isSuccLimit_opow, isSuccLimit_opow_left, opow_le_opow_left, left_le_opow, right_le_opow, opow_add, opow_mul, log, lt_opow_succ_log_self, opow_log_le_self, div_opow_log_pos, div_opow_log_lt, SetTheory/Ordinal/Exponential.lean:125, 133, 171, 174, 188, 202, 216, 223, 251, 292, 378, 384, 468, 474"
    checked: original
    note: "출처는 opow_add 와 opow_mul 을 지수에 대한 초한 귀납법으로 증명하고, 이 항목의 (1)과 (2)는 유한한 받침을 갖는 함수 전체 사이의 순서동형사상으로 증명한다. (3)은 isNormal_opow 와 opow_lt_opow_iff_right 에, (4)는 isSuccLimit_opow_left, opow_le_opow_left, left_le_opow 에, (5)의 β 는 출처의 log 에, (5)의 κ 의 범위는 div_opow_log_pos 와 div_opow_log_lt 에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고 $\alpha, \beta, \gamma, \delta \in H(X)$라 하자. 거듭제곱 $\alpha^\beta$는 [[ordinal-exponentiation|서수의 거듭제곱]], 곱은 [[ordinal-multiplication|서수의 곱]], 합은 [[ordinal-addition|서수의 합]]의 것이고, 정규함수는 [[normal-functions-on-well-ordered-sets|정규함수]]의 것이다. $2$는 [[finite-ordinals-and-omega|유한 서수]] $2_X$이다. 다음이 성립한다.

1. (지수의 합) $\alpha^{\beta + \gamma} = \alpha^\beta \cdot \alpha^\gamma$이다.
2. (지수의 곱) $(\alpha^\beta)^\gamma = \alpha^{\beta\gamma}$이다. (1)과 (2)는 $\alpha = 0$일 때도 성립한다.
3. (지수와 순서) $2 \preceq \alpha$이면 다음이 성립한다.
   - (i) $\beta \prec \gamma$인 것은 정확히 $\alpha^\beta \prec \alpha^\gamma$일 때이고, $\beta = \gamma$인 것은 정확히 $\alpha^\beta = \alpha^\gamma$일 때이다.
   - (ii) $\beta$를 $\alpha^\beta$로 보내는 함수 $H(X) \to H(X)$는 정규함수이다. 따라서 $\beta \preceq \alpha^\beta$이고, $\beta$가 극한 서수이면 $\alpha^\beta$도 극한 서수이다.
4. (밑과 순서) $\beta \preceq \gamma$이면 $\beta^\alpha \preceq \gamma^\alpha$이다. $\beta \ne 0$이면 $\alpha \preceq \alpha^\beta$이다. $\alpha$가 극한 서수이고 $\beta \ne 0$이면 $\alpha^\beta$는 극한 서수이다.
5. (가장 큰 거듭제곱으로 나누기) $2 \preceq \alpha$이고 $\delta \ne 0$이면
   $$
   \begin{gathered}
   \delta = \alpha^\beta \cdot \kappa + \rho, \\
   0 \prec \kappa \prec \alpha, \qquad \rho \prec \alpha^\beta
   \end{gathered}
   $$
   인 $\beta, \kappa, \rho \in H(X)$가 정확히 한 벌 있다. 이 $\beta$는 $\alpha^\beta \preceq \delta$인 가장 큰 서수이고, $\beta \preceq \delta$이며 $\delta \prec \alpha^{\beta + 1}$이고 $\rho \prec \delta$이다.
:::

:::english
Let $X$ be a self-pairing set and $\alpha, \beta, \gamma, \delta \in H(X)$. Powers $\alpha^\beta$, products and sums are as in the entries on ordinal exponentiation, multiplication and addition, and normal functions are as in the entry of that name. Here $2$ is the finite ordinal $2_X$. The following hold.

1. (Sums in the exponent) $\alpha^{\beta + \gamma} = \alpha^\beta \cdot \alpha^\gamma$.
2. (Products in the exponent) $(\alpha^\beta)^\gamma = \alpha^{\beta\gamma}$. Both (1) and (2) hold for $\alpha = 0$ as well.
3. (Exponents and order) If $2 \preceq \alpha$, the following hold.
   - (i) $\beta \prec \gamma$ exactly when $\alpha^\beta \prec \alpha^\gamma$, and $\beta = \gamma$ exactly when $\alpha^\beta = \alpha^\gamma$.
   - (ii) The map $H(X) \to H(X)$ sending $\beta$ to $\alpha^\beta$ is a normal function. Hence $\beta \preceq \alpha^\beta$, and $\alpha^\beta$ is a limit ordinal whenever $\beta$ is.
4. (Bases and order) If $\beta \preceq \gamma$, then $\beta^\alpha \preceq \gamma^\alpha$. If $\beta \ne 0$, then $\alpha \preceq \alpha^\beta$. If $\alpha$ is a limit ordinal and $\beta \ne 0$, then $\alpha^\beta$ is a limit ordinal.
5. (Dividing by the largest power) If $2 \preceq \alpha$ and $\delta \ne 0$, there is exactly one choice of $\beta, \kappa, \rho \in H(X)$ with
   $$
   \begin{gathered}
   \delta = \alpha^\beta \cdot \kappa + \rho, \\
   0 \prec \kappa \prec \alpha, \qquad \rho \prec \alpha^\beta.
   \end{gathered}
   $$
   This $\beta$ is the greatest ordinal with $\alpha^\beta \preceq \delta$, and $\beta \preceq \delta$, $\delta \prec \alpha^{\beta + 1}$ and $\rho \prec \delta$.
:::

## 직관

자리와 숫자의 그림으로 보면 두 지수법칙은 자리를 나누는 방법입니다. 자리가 $\beta$만큼 있고 그 뒤에 $\gamma$만큼 더 있으면, 수 하나는 뒤쪽 자리의 부분과 앞쪽 자리의 부분으로 나뉘고 뒤쪽을 먼저 비교합니다. 이것이 $\alpha^\beta \cdot \alpha^\gamma$입니다. 자리가 $\beta$만큼씩 $\gamma$ 묶음 있으면 묶음 하나를 큰 숫자 하나로 볼 수 있고, 큰 숫자는 $\alpha^\beta$만큼 있습니다. 이것이 $(\alpha^\beta)^\gamma$입니다.

(5)는 수의 가장 높은 자리를 읽는 일입니다. $\delta$를 $\alpha$진법으로 적는다고 생각하면 $\beta$는 가장 높은 자리, $\kappa$는 그 자리의 숫자, $\rho$는 나머지 자리의 부분입니다. $\rho$는 $\delta$보다 작으므로 같은 일을 $\rho$에 되풀이할 수 있습니다.

$(\alpha\beta)^\gamma$를 $\alpha^\gamma \cdot \beta^\gamma$로 나누는 법칙은 유한 서수에서는 성립하지만 서수 전체에서는 성립하지 않습니다. 서수의 곱은 차례를 바꾸면 값이 달라질 수 있기 때문입니다.

## 증명

:::idea
(1)과 (2)는 유한한 받침을 갖는 함수를 잘라 붙이는 순서동형사상입니다. (3)은 다음 서수에서 엄격하게 커진다는 것과 극한 서수에서의 재귀식을 정규함수의 판정에 넣습니다. (5)는 정규함수의 값이 $\delta$를 넘기 직전의 자리를 찾고, 그 거듭제곱으로 나눕니다.
:::

:::proof
"거듭 (n)"은 [[ordinal-exponentiation|서수의 거듭제곱]], "곱 (n)"은 [[ordinal-multiplication|서수의 곱]], "나눔 (n)"은 [[ordinal-division|서수의 나눗셈]], "합 (n)"은 [[ordinal-addition|서수의 합]], "정규 (n)"은 [[normal-functions-on-well-ordered-sets|정규함수]], "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호이다. $A = H(X)_{\prec \alpha}$, $B = H(X)_{\prec \beta}$, $C = H(X)_{\prec \gamma}$라 하면 순서형 (3)에 의해 순서형이 $\alpha$, $\beta$, $\gamma$이다. $\operatorname{FS}$는 거듭제곱의 정의의 것이고 거듭 (1)에 의해 정렬집합이다. 정렬집합 사이의 엄격하게 순서를 지키는 전사는 순서동형사상이고([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)), 그때 순서형이 같다(순서형 (1)).

**1의 증명.** $\alpha = 0$이라 하자. $\gamma = 0$이면 양쪽이 $0^\beta$이다. $\gamma \ne 0$이면 합 (3)과 (4)에 의해 $\beta + \gamma \ne 0$이므로 왼쪽은 $0$이고, 오른쪽은 $0^\beta \cdot 0 = 0$이다.

$\alpha \ne 0$이라 하자. $U$를 $B$ 뒤에 $C$를 [[lexicographic-and-ordered-sum|이어 붙인]] 정렬집합이라 하면 $\operatorname{ot}_X(U) = \beta + \gamma$이므로 거듭 (2)에 의해 왼쪽은 $\operatorname{FS}(U, A)$의 순서형이다. $f \in \operatorname{FS}(U, A)$에 대하여 $f_1(c) = f((c, 1))$, $f_0(b) = f((b, 0))$으로 둔다. $f$를 $(f_1, f_0)$으로 보내는 함수
$$
\operatorname{FS}(U, A) \to \operatorname{FS}(C, A) \times \operatorname{FS}(B, A)
$$
는 전단사이다. $f$의 받침이 유한한 것은 $f_1$과 $f_0$의 받침이 둘 다 유한한 것과 같기 때문이다. $f \prec_{\mathrm{fs}} g$라 하자. $f_1 \ne g_1$이면 $C$에서 온 자리가 $B$에서 온 자리보다 뒤이므로 가장 뒤의 다른 자리는 $C$에서 온 것이고 $f_1 \prec_{\mathrm{fs}} g_1$이다. $f_1 = g_1$이면 $f_0 \prec_{\mathrm{fs}} g_0$이다. 따라서 오른쪽에 사전식 순서를 주면 이 함수는 엄격하게 순서를 지킨다. 곱 (1)에 의해 오른쪽의 순서형은 $\alpha^\beta \cdot \alpha^\gamma$이다.

**2의 증명.** $\alpha = 0$이라 하자. $\beta = 0$이면 $(0^0)^\gamma = 1^\gamma = 1$이고 $0^{0 \cdot \gamma} = 0^0 = 1$이다. $\beta \ne 0$이고 $\gamma = 0$이면 양쪽이 $1$이다. $\beta \ne 0$이고 $\gamma \ne 0$이면 왼쪽은 $0^\gamma = 0$이고, 곱 (3)에 의해 $\beta\gamma \ne 0$이므로 오른쪽도 $0$이다.

$\alpha \ne 0$이라 하자. $C \times B$에 사전식 순서를 주면 순서형이 $\beta\gamma$이므로 거듭 (2)에 의해 $\alpha^{\beta\gamma}$는 $\operatorname{FS}(C \times B, A)$의 순서형이고, $(\alpha^\beta)^\gamma$는 $\operatorname{FS}(C, \operatorname{FS}(B, A))$의 순서형이다. $f \in \operatorname{FS}(C \times B, A)$와 $c \in C$에 대하여 $B$에서 $A$로의 함수 $\hat{f}(c)$를 $\hat{f}(c)(b) = f((c, b))$로 정한다. $\operatorname{FS}(B, A)$의 최소 원소는 모든 값이 $0_A$인 함수이므로(거듭 (1)) $\hat{f}(c)$가 최소 원소가 아닌 것은 $(c, b) \in \operatorname{supp} f$인 $b$가 있을 때이다. 따라서 $\hat{f}$의 받침은 $\operatorname{supp} f$의 원소의 첫째 성분 전체이고, $\operatorname{supp} f$에서 첫째 성분이 $c$인 것들의 둘째 성분 전체가 $\hat{f}(c)$의 받침이다. $\operatorname{supp} f$가 유한집합이면 [[image-of-finite-set|유한집합의 상]]의 (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\hat{f}$의 받침과 모든 $\hat{f}(c)$의 받침이 유한집합이다. 거꾸로 이 받침들이 모두 유한집합이면, 첫째 성분을 주는 함수에 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)를 써서 $\operatorname{supp} f$가 유한집합이다. 그러므로 $f$를 $\hat{f}$로 보내는 함수는 $\operatorname{FS}(C \times B, A)$에서 $\operatorname{FS}(C, \operatorname{FS}(B, A))$로의 전단사이다.

$f \prec_{\mathrm{fs}} g$이고 가장 뒤의 다른 자리가 $(c, b)$라 하자. $c \prec c'$이면 $(c', b')$은 모두 $(c, b)$보다 뒤이므로 $\hat{f}(c') = \hat{g}(c')$이다. $b \prec b'$이면 $f((c, b')) = g((c, b'))$이다. 따라서 $c$는 $\hat{f}$와 $\hat{g}$가 다른 가장 뒤의 자리이고, $b$는 $\hat{f}(c)$와 $\hat{g}(c)$가 다른 가장 뒤의 자리이며, $f((c, b)) \prec g((c, b))$이므로 $\hat{f}(c) \prec_{\mathrm{fs}} \hat{g}(c)$이다. 곧 $\hat{f} \prec_{\mathrm{fs}} \hat{g}$이다.

**3의 증명.** $2 \preceq \alpha$이면 거듭 (4)에 의해 $\alpha^\beta \ne 0$이고 $1 \prec \alpha$이므로 곱 (3), (7)의 (i)과 거듭 (5)의 (i)에 의해
$$
\alpha^\beta = \alpha^\beta \cdot 1 \prec \alpha^\beta \cdot \alpha = \alpha^{\beta + 1}
$$
이다. $\beta$가 극한 서수이면 거듭 (5)의 (ii)가 있다. 정규 (1)에 의해 $\beta$를 $\alpha^\beta$로 보내는 함수는 정규함수이다. 정규함수는 엄격하게 순서를 지키고 $H(X)$는 전순서집합이므로 순서를 지키는 함수와 순서동형의 (1)의 (iii)에 의해 (i)이 성립한다. (ii)의 둘째 문장은 정규 (5)와 (3)이다.

**4의 증명.** $\beta \preceq \gamma$라 하고 $D = H(X)_{\prec \alpha}$라 하자. $\beta = 0$이면 $\alpha = 0$일 때 $\beta^\alpha = 1 = \gamma^\alpha$이고 $\alpha \ne 0$일 때 $\beta^\alpha = 0$이다. $\beta \ne 0$이면 $B \subseteq C$이고 두 집합의 최소 원소가 같으므로, $D$에서 $B$로의 유한한 받침을 갖는 함수를 $C$로의 함수로 보면 받침이 그대로이고 $\operatorname{FS}(D, B) \subseteq \operatorname{FS}(D, C)$이며 앞의 순서는 뒤의 순서를 제한한 것이다. 순서형 (5)에 의해 $\beta^\alpha \preceq \gamma^\alpha$이다.

$\beta \ne 0$이라 하자. $\alpha = 0$이면 $\alpha \preceq \alpha^\beta$이다. $\alpha \ne 0$이면 $1 \preceq \beta$이므로 거듭 (4)와 (3)에 의해 $\alpha = \alpha^1 \preceq \alpha^\beta$이다.

$\alpha$가 극한 서수이고 $\beta \ne 0$이라 하자. [[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (ii)에 의해 $\omega \preceq \alpha$이므로 $2 \preceq \alpha$이고, $\beta$가 극한 서수이면 (3)의 (ii)이다. 그렇지 않으면 $\beta = \beta' + 1$이고([[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (2)) $\alpha^\beta = \alpha^{\beta'} \cdot \alpha$이다. $\alpha^{\beta'} \ne 0$이므로 곱 (8)에 의해 이것은 극한 서수이다.

**5의 증명.** $F(\beta) = \alpha^\beta$는 (3)에 의해 정규함수이다. $\delta \ne 0$이므로 $F(0) = 1 \preceq \delta$이고, (3)의 (ii)에 의해 $\delta \prec \delta + 1 \preceq F(\delta + 1)$이다. 정규 (6)에 의해 $\alpha^\beta \preceq \delta$인 가장 큰 $\beta$가 있고
$$\alpha^\beta \preceq \delta \prec \alpha^{\beta + 1} = \alpha^\beta \cdot \alpha$$
이다. (3)의 (ii)에 의해 $\beta \preceq \alpha^\beta \preceq \delta$이다. $\alpha^\beta \ne 0$이므로 나눔 (1)에 의해 $\delta = \alpha^\beta \cdot \kappa + \rho$, $\rho \prec \alpha^\beta$로 쓸 수 있고, 나눔 (3)에 의해 $\kappa \prec \alpha$이다. $\kappa = 0$이면 $\delta = \rho \prec \alpha^\beta$가 되므로 $\kappa \ne 0$이다. $\rho \prec \alpha^\beta \preceq \delta$이다.

하나뿐이라는 것을 보인다. $\beta$, $\kappa$, $\rho$가 진술의 조건을 만족한다고 하자. $1 \preceq \kappa$이므로 $\alpha^\beta \preceq \alpha^\beta \cdot \kappa \preceq \delta$이고, $\kappa \prec \alpha$이므로 나눔 (3)에 의해 $\delta \prec \alpha^\beta \cdot \alpha = \alpha^{\beta + 1}$이다. 정규 (6)에 의해 이런 $\beta$는 하나뿐이다. $\beta$가 정해지면 $\kappa$와 $\rho$는 나눔 (1)에 의해 하나로 정해진다.
:::

## 예시와 반례

:::example[$\omega$의 거듭제곱으로 나누기]
$\delta = \omega^2 \cdot 3 + \omega \cdot 5 + 7$에 $\alpha = \omega$로 (5)를 쓰면 $\beta = 2$, $\kappa = 3$, $\rho = \omega \cdot 5 + 7$입니다. $\rho$에 다시 쓰면 $\beta = 1$, $\kappa = 5$, $\rho = 7$이고, $7$에 쓰면 $\beta = 0$, $\kappa = 7$, $\rho = 0$입니다. 나머지가 $0$이 되면 멈춥니다.
:::

:::example[유한 서수에서는 진법의 가장 높은 자리]
$\alpha = 10$, $\delta = 3052$이면 $3052 = 10^3 \cdot 3 + 52$이므로 $\beta = 3$, $\kappa = 3$, $\rho = 52$입니다. $3052$를 십진법으로 적었을 때 가장 높은 자리가 $10^3$의 자리이고 그 숫자가 $3$이라는 것과 같습니다.
:::

:::counterexample[밑끼리 곱한 것의 거듭제곱]
$(\omega \cdot 2)^2$은 $\omega^2 \cdot 2^2$과 다릅니다. 결합법칙과 $2 \cdot \omega = \omega$에 의해
$$
\begin{aligned}
(\omega \cdot 2)^2 &= \omega \cdot (2 \cdot \omega) \cdot 2 \\
&= \omega \cdot \omega \cdot 2 = \omega^2 \cdot 2
\end{aligned}
$$
이고, 이것은 $\omega^2 \cdot 2^2 = \omega^2 \cdot 4$보다 작습니다.
:::

:::counterexample[밑이 커져도 거듭제곱은 그대로일 수 있다]
(4)의 첫 부등식은 엄격하지 않습니다. $2 \prec 3$이지만 $2^\omega = \omega = 3^\omega$입니다. (3)의 (i)에서 $2 \preceq \alpha$라는 조건도 필요합니다. $\alpha = 1$이면 지수가 무엇이든 값이 $1$입니다.
:::

## 확인 질문

:::check[$2^{\omega \cdot \omega}$을 $\omega$의 거듭제곱으로 적으면?]
(2)에 의해 $(2^\omega)^\omega = \omega^\omega$입니다.
:::

:::check[$\omega^\omega$보다 작은 $0$이 아닌 서수 $\delta$에 $\alpha = \omega$로 (5)를 쓰면 $\beta$는 어떤 서수인가?]
유한 서수입니다. $\omega^\beta \preceq \delta \prec \omega^\omega$이므로 (3)의 (i)에 의해 $\beta \prec \omega$입니다.
:::
