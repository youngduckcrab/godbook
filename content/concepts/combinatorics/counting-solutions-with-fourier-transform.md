---
title: 푸리에 변환으로 일차방정식의 해 세기
title_en: Counting Solutions of a Linear Equation with the Fourier Transform
aliases: [세 항 등차수열의 개수와 푸리에 변환, 일차방정식의 해의 무게 합, counting three-term progressions by Fourier analysis, Fourier formula for solutions of linear equations]
kind: theorem
field: combinatorics
msc: ["11B30", "11D79", "43A25"]
level: undergrad
summary: 유한 아벨군에서 정수 계수의 일차방정식 c₁x + c₂y + c₃z = 0 의 해에 세 함수의 값을 곱해 더한 수를 푸리에 계수의 곱의 합으로 쓴다. x + y = 2z 와 x + y + z = 0 의 식을 따로 적고, 한 함수의 계수가 작으면 이 합도 작다는 어림을 증명한다.
requires: [fourier-transform-on-finite-abelian-group, parseval-and-convolution-on-finite-abelian-group, group, number-groups, power-in-a-group, dual-group-of-finite-abelian-group, detecting-elements-with-characters, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, finite-sum-of-reals, complex-finite-sum, complex-field, complex-conjugate, modulus-of-complex-number, complex-cauchy-schwarz-inequality, square-root-exists, indicator-function, number-of-elements-is-unique, integers-modulo-n, greatest-common-divisor, bezout-identity]
proof: full
sources:
  - ref: green-finite-field-models
    loc: "3. Uniformity, Proposition 3.3 과 그 증명과 그 다음 문단, p. 5; 4. Roth's Theorem and the iteration method, Lemma 4.2, p. 7"
    checked: original
    note: "출처는 원소가 p 개인 체 위의 벡터공간에서 계수가 p 와 서로소인 k 변수의 일차방정식을 다루고, 해의 개수를 계수 λ₁ξ, …, λ_kξ 에서의 푸리에 변환의 곱의 합으로 쓴 뒤 자명한 항을 떼어 나머지를 횔더 부등식으로 어림한다. (1)은 k = 3 인 식을 일반 유한 아벨군과 임의의 정수 계수에 대하여 적은 것이고, (5)는 세 변수 가운데 하나의 계수만 어림하고 나머지는 코시–슈바르츠 부등식으로 다룬 것이다. 출처는 계수가 (1, 1, −2) 인 경우가 길이 3 인 등차수열이고 (1, 1, −1) 인 경우가 x + y = z 의 해라는 것을 따로 짚고, Lemma 4.2 에서 앞의 경우를 쓴다."
  - ref: zhang-roth-type-theorems
    loc: "4.1. The Integer Case 의 4.1.1. Global 3-AP Counting, p. 7"
    checked: original
    note: "정수의 집합의 세 항 등차수열의 개수를 원 위의 적분으로 쓰고, 법 N 의 정수의 집합에 대해서는 푸리에 변환의 내적으로 쓴다. 앞의 식의 적분할 함수가 (2)의 항과 같은 꼴이다."
  - ref: zhang-roth-type-theorems
    loc: "3.2. Roth's Theorem and the Relative Version in the Primes, Remark (1), p. 4"
    checked: original
    note: "두 원소의 체 위의 공간에서 첫 성분이 1 인 원소 전체는 밀도가 1/2 인데도 x + y − z = 0 의 해를 갖지 않는다고 적는다. 부분군의 잉여류에 해가 없다는 예시 '부분군과 그 잉여류'와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이라 하자. 정수 $c$에 대한 배수 $c \cdot x$는 [[power-in-a-group|군의 거듭제곱]]의 (4), 지표군 $\widehat{G}$와 $\widehat{G}$에서의 거듭제곱 $\lambda^c$, $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], 푸리에 변환 $\widehat{f}$와 읽는 약속은 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]], $\mathbb{C}^G$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 제곱근은 [[square-root-exists|제곱근의 존재]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다.

$c_1, c_2, c_3$이 정수이고 $f, g, h \in \mathbb{C}^G$일 때
$$
\begin{aligned}
S &= \{(x, y, z) \in G \times G \times G : \\
&\qquad c_1 \cdot x + c_2 \cdot y + c_3 \cdot z = 0\}, \\
T &= \sum_{(x, y, z) \in S} f(x)\,g(y)\,h(z)
\end{aligned}
$$
로 두자. $f = \chi_A$, $g = \chi_B$, $h = \chi_C$이면 $T$는 $x \in A$, $y \in B$, $z \in C$인 해 $(x, y, z)$의 개수이다.

다음이 성립한다.

1. (일반식)
   $$
   T = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda^{c_1})\,\widehat{g}(\lambda^{c_2})\,\widehat{h}(\lambda^{c_3})
   $$
   이다.
2. ($x + y = 2 \cdot z$) $c_1 = c_2 = 1$, $c_3 = -2$이면
   $$
   T = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\widehat{g}(\lambda)\,\widehat{h}(\lambda^{-2})
   $$
   이다.
3. ($x + y + z = 0$) $c_1 = c_2 = c_3 = 1$이면
   $$
   T = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\widehat{g}(\lambda)\,\widehat{h}(\lambda)
   $$
   이다.
4. (한 함수의 계수로 누르기) $c_1, c_2 \in \{1, -1\}$이고, $M \ge 0$이 실수로서 모든 $\lambda \in \widehat{G}$에서 $|\widehat{h}(\lambda^{c_3})| \le M$이면
   $$
   \begin{aligned}
   |T| &\le M \sqrt{\sum_{x \in G} |f(x)|^2} \\
   &\qquad \cdot \sqrt{\sum_{x \in G} |g(x)|^2}
   \end{aligned}
   $$
   이다. 특히 모든 $\lambda \in \widehat{G}$에서 $|\widehat{h}(\lambda)| \le M$이면 이 부등식이 성립한다.
5. (해의 개수와 예상값) $c_1, c_2 \in \{1, -1\}$이고 $A, B, C \subseteq G$이며, $f = \chi_A$, $g = \chi_B$, $h = \chi_C$라 하자. $M \ge 0$이 실수이고 $u_G$가 아닌 모든 $\lambda \in \widehat{G}$에서 $|\widehat{\chi_C}(\lambda^{c_3})| \le M$이면
   $$
   \Bigl| T - \frac{|A|\,|B|\,|C|}{|G|} \Bigr| \le M \sqrt{|A|\,|B|}
   $$
   이다. $c_3$과 $|G|$가 [[greatest-common-divisor|서로소]]이면, $u_G$가 아닌 모든 $\lambda \in \widehat{G}$에서 $|\widehat{\chi_C}(\lambda)| \le M$이기만 하면 이 조건이 성립한다.
:::

:::english
Let $G$ be a finite abelian group written additively. The multiple $c \cdot x$ for an integer $c$ is as in (4) of the entry on powers in a group, the character group $\widehat{G}$, the power $\lambda^c$ in $\widehat{G}$ and $u_G$ are as in the entry on the character group of a finite abelian group, the Fourier transform $\widehat{f}$ and the reading convention are as in the entry on the Fourier transform on a finite abelian group, $\mathbb{C}^G$ is as in the entry on function spaces on a finite set, square roots are as in the entry on the existence of square roots, and the indicator function $\chi_A$ is as in the entry on indicator functions.

For integers $c_1, c_2, c_3$ and $f, g, h \in \mathbb{C}^G$ put
$$
\begin{aligned}
S &= \{(x, y, z) \in G \times G \times G : \\
&\qquad c_1 \cdot x + c_2 \cdot y + c_3 \cdot z = 0\}, \\
T &= \sum_{(x, y, z) \in S} f(x)\,g(y)\,h(z).
\end{aligned}
$$
If $f = \chi_A$, $g = \chi_B$, $h = \chi_C$, then $T$ is the number of solutions $(x, y, z)$ with $x \in A$, $y \in B$, $z \in C$.

The following hold.

1. (General formula)
   $$
   T = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda^{c_1})\,\widehat{g}(\lambda^{c_2})\,\widehat{h}(\lambda^{c_3}).
   $$
2. ($x + y = 2 \cdot z$) If $c_1 = c_2 = 1$ and $c_3 = -2$, then
   $$
   T = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\widehat{g}(\lambda)\,\widehat{h}(\lambda^{-2}).
   $$
3. ($x + y + z = 0$) If $c_1 = c_2 = c_3 = 1$, then
   $$
   T = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\widehat{g}(\lambda)\,\widehat{h}(\lambda).
   $$
4. (Bounding by the coefficients of one function) If $c_1, c_2 \in \{1, -1\}$ and $M \ge 0$ is a real number with $|\widehat{h}(\lambda^{c_3})| \le M$ for all $\lambda \in \widehat{G}$, then
   $$
   \begin{aligned}
   |T| &\le M \sqrt{\sum_{x \in G} |f(x)|^2} \\
   &\qquad \cdot \sqrt{\sum_{x \in G} |g(x)|^2}.
   \end{aligned}
   $$
   In particular this inequality holds if $|\widehat{h}(\lambda)| \le M$ for all $\lambda \in \widehat{G}$.
5. (Number of solutions and the expected value) Let $c_1, c_2 \in \{1, -1\}$, $A, B, C \subseteq G$, and $f = \chi_A$, $g = \chi_B$, $h = \chi_C$. If $M \ge 0$ is a real number and $|\widehat{\chi_C}(\lambda^{c_3})| \le M$ for all $\lambda \in \widehat{G}$ other than $u_G$, then
   $$
   \Bigl| T - \frac{|A|\,|B|\,|C|}{|G|} \Bigr| \le M \sqrt{|A|\,|B|}.
   $$
   If $c_3$ and $|G|$ are relatively prime, then this condition holds as soon as $|\widehat{\chi_C}(\lambda)| \le M$ for all $\lambda \in \widehat{G}$ other than $u_G$.
:::

## 직관

세 원소가 차례로 등차수열을 이룬다는 것은 가운데 항의 두 배가 양 끝의 합과 같다는 것입니다. 가운데를 $z$, 양 끝을 $x$, $y$로 쓰면 $x + y = 2 \cdot z$입니다. 집합 $A$ 안의 세 항 등차수열을 세는 일은 이 방정식의 해를 $A$ 안에서 세는 일입니다.

$x$, $y$, $z$를 $A$, $B$, $C$에서 따로따로 고르면 $|A|\,|B|\,|C|$가지이고, $c_1 \cdot x + c_2 \cdot y + c_3 \cdot z$의 값이 고르게 퍼진다면 그 가운데 $\frac{1}{|G|}$이 $0$이 됩니다. 이 예상값이 (1)에서 자명한 지표가 내는 항입니다. 실제 개수와 예상값의 차이는 다른 지표들이 만듭니다.

그 차이를 누를 때 세 함수의 계수가 모두 작을 필요는 없습니다. 하나만 작으면 됩니다. 나머지 둘은 파스발 등식이 제곱의 합으로 관리해 줍니다. 거꾸로 읽으면, $c_3$과 $|G|$가 서로소일 때 해의 개수가 예상값과 많이 다르면 어떤 자명하지 않은 지표에서 $C$의 계수가 크다는 결론이 나옵니다. 해가 없다는 가정을 큰 계수 하나로 바꾸는 이 전환이 세 항 등차수열의 정리들의 첫걸음입니다.

## 증명

:::idea
해의 조건을 지표로 골라낸다. $\lambda(c_1 \cdot x + c_2 \cdot y + c_3 \cdot z)$는 $\lambda^{c_1}(x)$, $\lambda^{c_2}(y)$, $\lambda^{c_3}(z)$의 곱이므로 세 변수의 합이 갈라진다.
:::

:::hint
갈라진 합 $\sum_{x} f(x)\,\lambda^{c_1}(x)$는 $\widehat{f}$의 어느 지표에서의 값인가? 그 뒤에 $\lambda$를 $\overline{\lambda}$로 바꾸어 더한다.
:::

:::hint
(4)에서는 $|\widehat{h}(\lambda^{c_3})|$을 $M$으로 바꾼 뒤 남은 $|\widehat{f}|\,|\widehat{g}|$의 합에 코시–슈바르츠 부등식과 파스발 등식을 쓴다.
:::

:::proof
합의 성질의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**(1)** [[detecting-elements-with-characters|지표로 원소를 골라내기]]의 (2)를 $X = G \times G \times G$, $p(x, y, z) = c_1 \cdot x + c_2 \cdot y + c_3 \cdot z$, $t(x, y, z) = f(x)\,g(y)\,h(z)$와 원소 $0$에 쓴다. [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (ii)와 (4)에 의해
$$
\lambda(p(x, y, z)) = \lambda^{c_1}(x)\,\lambda^{c_2}(y)\,\lambda^{c_3}(z)
$$
이다. $\mu \in \widehat{G}$이면 $\sum_{x \in G} f(x)\,\mu(x) = \widehat{f}(\overline{\mu})$이다. $\overline{\lambda^{c}} = \lambda^{-c}$이므로, 합의 성질 (9), (10)으로 세 변수의 합을 가르면
$$
\begin{aligned}
T &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda^{-c_1}) \\
&\qquad\quad \cdot \widehat{g}(\lambda^{-c_2})\,\widehat{h}(\lambda^{-c_3})
\end{aligned}
$$
이다. 유한 아벨군의 지표군의 (5)로 $\lambda$를 $\overline{\lambda} = \lambda^{-1}$로 바꾸어 더하면 원하는 식이다. $f$, $g$, $h$가 지시함수이면 $f(x)\,g(y)\,h(z)$는 $x \in A$, $y \in B$, $z \in C$일 때 $1$, 아니면 $0$이므로 $T$는 그런 해의 개수이다.

**(2), (3)** (1)에 계수를 넣은 것이다. $x + y + (-2) \cdot z = 0$인 것은 $x + y = 2 \cdot z$인 것과 같다.

**(4)** (1)과 [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해
$$
\begin{aligned}
|T| &\le \frac{M}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{f}(\lambda^{c_1})| \\
&\qquad\quad \cdot |\widehat{g}(\lambda^{c_2})|
\end{aligned}
$$
이다. $\widehat{G}$의 원소를 늘어놓고 [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (4)를 두 열 $|\widehat{f}(\lambda^{c_1})|$, $|\widehat{g}(\lambda^{c_2})|$에 쓰면, 오른쪽의 합의 제곱은 $|\widehat{f}(\lambda^{c_1})|^2$의 합과 $|\widehat{g}(\lambda^{c_2})|^2$의 합의 곱 이하이다. $c_1$은 $1$이거나 $-1$이므로 $\lambda$를 $\lambda^{c_1}$로 보내는 함수는 $\widehat{G}$의 전단사이고, [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (1)에 의해
$$
\sum_{\lambda \in \widehat{G}} |\widehat{f}(\lambda^{c_1})|^2 = |G| \sum_{x \in G} |f(x)|^2
$$
이다. $g$와 $c_2$도 마찬가지이다. 따라서 두 합의 곱의 제곱근은 $|G|$에 두 제곱근 $\sqrt{\sum_{x} |f(x)|^2}$과 $\sqrt{\sum_{x} |g(x)|^2}$을 곱한 것이고, $\frac{M}{|G|}$을 곱하면 (4)를 얻는다. $\lambda^{c_3} \in \widehat{G}$이므로 모든 지표에서 $|\widehat{h}| \le M$이면 (4)의 조건이 성립한다.

**(5)** $u_G^{c} = u_G$이므로 (1)의 합에서 $\lambda = u_G$의 항은 $|A|\,|B|\,|C|$이다. 이 항을 빼면
$$
\begin{aligned}
&\Bigl| T - \frac{|A|\,|B|\,|C|}{|G|} \Bigr| \\
&\quad \le \frac{M}{|G|} \sum_{\substack{\lambda \in \widehat{G} \\ \lambda \ne u_G}} |\widehat{\chi_A}(\lambda^{c_1})| \\
&\qquad\quad \cdot |\widehat{\chi_B}(\lambda^{c_2})|
\end{aligned}
$$
이다. 오른쪽의 합은 $\widehat{G}$ 전체 위의 합 이하이므로 (4)의 증명과 같은 어림이 통한다. $\sum_{x \in G} |\chi_A(x)|^2 = |A|$이고 $\sum_{x \in G} |\chi_B(x)|^2 = |B|$이다.

이제 $c_3$과 $|G|$가 서로소이고 $\lambda \ne u_G$라 하자. [[bezout-identity|베주 항등식]]에 의해 $sc_3 + t|G| = 1$인 정수 $s$, $t$가 있고, $\lambda = (\lambda^{c_3})^s (\lambda^{|G|})^t = (\lambda^{c_3})^s$이다. $\lambda^{|G|} = u_G$이기 때문이다(유한 아벨군의 지표군의 (4)). 따라서 $\lambda^{c_3} \ne u_G$이고, 가정에 의해 $|\widehat{\chi_C}(\lambda^{c_3})| \le M$이다.
:::

## 예시와 반례

:::example[법 5의 정수의 세 항 등차수열]
$G = \mathbb{Z}_5$, $A = B = C = \{[0], [1]\}$이라 합시다. $x + y = 2 \cdot z$의 해를 $A$ 안에서 찾으면 $z = [0]$일 때 $x + y = [0]$이므로 $([0], [0], [0])$이고, $z = [1]$일 때 $x + y = [2]$이므로 $([1], [1], [1])$입니다. 해는 세 항이 모두 같은 두 개뿐이고 예상값은 $\frac{8}{5} = 1.6$입니다. 자명하지 않은 지표에서 $|\widehat{\chi_A}(\lambda_r)| = |1 + \omega_5^{-r}| = 2\bigl|\cos\frac{\pi r}{5}\bigr| \le 2\cos\frac{\pi}{5} < 1.62$이고, 차이 $0.4$는 (5)의 어림 $1.62 \cdot 2 = 3.24$보다 작습니다.
:::

:::example[부분군과 그 잉여류]
$H$가 $G$의 부분군이면 $x + y + z = 0$의 해 가운데 세 성분이 모두 $H$에 있는 것은 $x$, $y$를 고르면 $z$가 정해지므로 $|H|^2$개입니다. 예상값은 $\frac{|H|^3}{|G|}$이고, $H \ne G$이면 해가 예상값보다 많습니다. $G = \mathbb{Z}_4$에서 $H = \{[0], [2]\}$의 잉여류 $A = \{[1], [3]\}$을 쓰면 홀수 셋의 합은 홀수이므로 해가 하나도 없습니다. 크기가 같은 두 집합에서 해의 개수가 예상값 $2$의 위와 아래로 갈립니다.
:::

:::counterexample[2배가 자명해지는 군]
(5)의 조건은 $\lambda^{c_3}$에서의 값에 대한 것이고, $\lambda \ne u_G$여도 $\lambda^{c_3} = u_G$일 수 있습니다. 모든 원소의 두 배가 $0$인 군 $(\mathbb{Z}_2)^n$에서 $c_3 = -2$이면 모든 $\lambda$에서 $\lambda^{-2} = u_G$입니다. 이때 $M$은 $|C|$ 이상이어야 하고 (5)는 쓸모 있는 어림을 주지 않습니다. 실제로 이 군에서 $x + y = 2 \cdot z$는 $x = y$라는 조건이 되어, $z$를 아무렇게나 골라도 됩니다. $A = B = C$이면 해는 $|A|^2$개입니다.
:::

## 확인 질문

:::check[$h$가 값이 늘 $1$인 함수이면 (3)의 $T$는 얼마일까요?]
$\widehat{h}$는 $u_G$에서 $|G|$이고 다른 지표에서 $0$이므로 $T = \widehat{f}(u_G)\,\widehat{g}(u_G) = \bigl(\sum_x f(x)\bigr)\bigl(\sum_y g(y)\bigr)$입니다. $x$와 $y$를 마음대로 고르면 $z$가 하나로 정해진다는 것과 맞습니다.
:::

:::check[(4)에서 $f$, $g$, $h$ 가운데 하나가 영함수이면 부등식은 어떻게 되나요?]
$T = 0$이므로 부등식은 언제나 성립합니다. $f = 0$이나 $g = 0$이면 오른쪽도 $0$입니다. $h = 0$이면 $M = 0$으로 둘 수 있고, 이때도 양쪽이 $0$입니다.
:::
