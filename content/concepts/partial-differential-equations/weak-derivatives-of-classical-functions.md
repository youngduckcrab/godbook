---
title: 이미 아는 함수의 약한 도함수
title_en: Weak Derivatives of Classical Functions
aliases: [고전적 도함수와 약한 도함수의 일치, 조각마다 연속미분가능한 함수의 약한 도함수, 로그 잘라내기, 한 점은 약한 도함수에 보이지 않는다, piecewise C¹ functions, logarithmic cut-off, removable points for weak derivatives]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "26B05"]
level: undergrad
summary: 연속미분가능한 함수의 약한 도함수는 보통의 도함수와 같다. 구면이나 초평면을 따라 꺾인 연속함수에서도 그렇고, 차원이 2 이상이면 한 점에서 나빠지는 함수에서도 그렇다는 것을 로그 잘라내기로 증명한다. 면을 따라 뛰는 함수에는 약한 도함수가 없다는 것도 보인다.
requires: [weak-derivative, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, mollification-in-l2, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, fundamental-theorem-of-calculus-first-form, smooth-bump-functions, set-of-content-zero, jordan-measurable-set, volume-of-the-n-ball, integral-in-spherical-coordinates, properties-of-integral-over-jordan-sets, natural-logarithm, chain-rule-for-total-derivative, rules-for-k-times-continuously-differentiable-maps, partial-derivative, bounded-convex-set-is-jordan-measurable, continuously-differentiable-map]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, 약한 도함수의 예 (p.14), Theorem 2.4 (pp.16–17)"
    checked: original
    note: "Theorem 2.4 는 유계인 립시츠 영역을 립시츠 영역 유한 개로 나눌 때, 연속이고 조각마다 연속미분가능한 함수가 약하게 미분가능하다는 것이다. 출처의 증명은 조각마다 경계항을 적고 서로 지운다. (2)는 나누는 자리에 대한 조건을 직선과 만나는 점의 개수로 바꾼 것이고, 증명도 직선마다 미적분의 기본정리를 쓰는 것으로 바꾸었다. 출처는 k번 연속미분가능한 함수의 약한 도함수가 보통의 도함수와 같다는 것과, |x| 의 약한 도함수가 부호 함수이고 부호 함수에는 약한 도함수가 없다는 것을 증명 없이 적는다. 앞의 것은 (1)의 (i)에, 뒤의 것은 (2)의 (i)과 (4)의 (ii)에서 n = 1 인 경우에 해당한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces (p.6)"
    checked: original
    note: "출처는 유계가 아니면서 일계 도함수의 n제곱이 적분가능한 함수의 예로 로그의 로그를 든다. 한 점에서 유계가 아닌 함수도 약하게 미분가능할 수 있다는 (3)의 배경이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_j u$는 [[weak-derivative|약한 도함수]]의 것이다. 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $N$이 $\Omega$에서 뺄 수 있는 집합이면 $g \in \mathcal{R}^2(\Omega - N)$이 주는 원소도 $J_\Omega g$로 쓴다. 닫힌 공 $C(p, r)$과 $\kappa_n = \operatorname{vol}(C(0, 1))$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것이다.

**직선 조건.** $j \in \{1, \dots, n\}$이고 $N$이 $\Omega$에서 뺄 수 있는 집합이라 하자. $\Omega$에 포함되는 모든 비퇴화 닫힌 상자 $R$에 대하여, $n = 1$이면 $N \cap R$이 유한집합이고, $n \ge 2$이면 $\mathbb{R}^{n-1}$의 부피가 $0$인 집합 $Z$가 있어 $j$번째를 뺀 좌표가 $Z$에 들지 않는 점들로 이루어진, $j$번째 축에 평행한 모든 직선이 $N \cap R$과 유한 개의 점에서만 만날 때 $N$이 **$j$번째 직선 조건**을 만족한다고 하자. 만나는 점이 없어도 된다. 이 이름은 이 강의에서 쓰려고 정한 것이다.

1. (연속미분가능한 함수)
   - (i) $f : \Omega \to \mathbb{R}$가 연속미분가능하고 $f, \partial_j f \in \mathcal{R}^2(\Omega)$이면 $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$이다. 특히 $C_c^1(\Omega)$의 모든 원소에서 그렇다.
   - (ii) $f \in \mathcal{R}^2(\Omega)$가 연속미분가능하고 $\mathsf{D}_j(J_\Omega f)$가 있으면 $\partial_j f \in \mathcal{R}^2(\Omega)$이고 $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$이다.
   - (iii) $f, g \in \mathcal{R}^2(\Omega)$가 연속이고 $\mathsf{D}_j(J_\Omega f) = J_\Omega g$이면 $\Omega$의 모든 점에서 $\partial_j f$가 있고 $\partial_j f = g$이다.
2. (이은 자리가 있는 함수) $f : \Omega \to \mathbb{R}$가 연속이고, $N$이 $\Omega$에서 뺄 수 있는 집합이며 $\Omega - N$에서 $f$가 연속미분가능하다고 하자. $\Omega$에 포함되는 모든 콤팩트 집합 $K$에 대하여 $\partial_j f$가 $K - N$에서 유계라 하자.
   - (i) $N$이 $j$번째 직선 조건을 만족하고 $f \in \mathcal{R}^2(\Omega)$, $\partial_j f \in \mathcal{R}^2(\Omega - N)$이면 $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$이다. $f$가 $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이면 뒤의 두 조건은 저절로 성립한다.
   - (ii) (구면) $p \in \mathbb{R}^n$이고 $r > 0$이면 $\{x \in \Omega : \lVert x - p \rVert = r\}$는 $\Omega$에서 뺄 수 있는 집합이고 모든 $j$에서 $j$번째 직선 조건을 만족한다.
   - (iii) (초평면) $0 \ne \nu \in \mathbb{R}^n$이고 $c \in \mathbb{R}$이면 $\{x \in \Omega : \langle x, \nu \rangle = c\}$는 $\Omega$에서 뺄 수 있는 집합이고 모든 $j$에서 $j$번째 직선 조건을 만족한다.
   - (iv) (합치기) $\Omega$의 유한 부분집합은 뺄 수 있는 집합이고 모든 $j$에서 $j$번째 직선 조건을 만족한다. $j$번째 직선 조건을 만족하는 두 집합의 합집합과, $j$번째 직선 조건을 만족하는 집합에 포함되는 뺄 수 있는 집합도 그렇다.
3. (점은 보이지 않는다) $n \ge 2$이고 $S$가 $\Omega$의 유한 부분집합이라 하자.
   - (i) $u, w \in \mathbf{L}^2(\Omega)$가 $\mathsf{D}_j(\operatorname{res}_{\Omega - S} u) = \operatorname{res}_{\Omega - S} w$이면 $\mathsf{D}_j u = w$이다.
   - (ii) $f : \Omega - S \to \mathbb{R}$가 연속미분가능하고 $f, \partial_j f \in \mathcal{R}^2(\Omega - S)$이면 $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$이다. $f$는 $S$의 점 둘레에서 유계가 아니어도 된다.
4. (뛰는 함수) $V \subseteq \Omega$가 열린집합이고 그 경계 $\partial V$에 대하여 $\partial V \cap \Omega$가 $\Omega$에서 뺄 수 있는 집합이며, 지시함수 $\chi_V$가 $\mathcal{R}^2(\Omega)$의 원소라 하자.
   - (i) $\mathsf{D}_j(J_\Omega\chi_V)$가 있으면 그것은 $0$이다.
   - (ii) $c \in \mathbb{R}$이고 $V = \{x \in \Omega : x_j > c\}$라 하자. $x_j = c$인 점이 $\Omega$에 있으면 $\mathsf{D}_j(J_\Omega\chi_V)$는 없다. $k \ne j$이면 $\mathsf{D}_k(J_\Omega\chi_V) = 0$이다.
   - (iii) $V = B(p, r)$이고 $C(p, r) \subseteq \Omega$이면 모든 $j$에서 $\mathsf{D}_j(J_\Omega\chi_V)$는 없다.
5. (로그 잘라내기) $n \ge 2$이고 $0 < \delta < 1$이라 하자. $x \in \mathbb{R}^n$에 대하여 $\rho = \lVert x \rVert$로 쓰고
   $$
   \chi_\delta(x) = \begin{cases} 1 & (\rho \le \delta^2) \\ \dfrac{\ln(\delta/\rho)}{\ln(1/\delta)} & (\delta^2 \le \rho \le \delta) \\ 0 & (\delta \le \rho) \end{cases}
   $$
   로 둔다. $\chi_\delta : \mathbb{R}^n \to [0, 1]$은 연속이고, $N_\delta = \{x : \lVert x \rVert \in \{\delta^2, \delta\}\}$ 밖에서 연속미분가능하다.
   - (i) (에너지) $\mathsf{D}_j(J_{\mathbb{R}^n}\chi_\delta) = J_{\mathbb{R}^n}(\partial_j\chi_\delta)$이고, $E_n(\delta) = \sum_{j=1}^{n} \int_{\mathbb{R}^n - N_\delta} (\partial_j\chi_\delta)^2$으로 쓰면
     $$
     \begin{gathered}
     E_2(\delta) = \frac{2\pi}{\ln(1/\delta)}, \\
     E_n(\delta) \le \frac{8\kappa_n\delta^{n-2}}{(\ln(1/\delta))^2} \quad (n \ge 3)
     \end{gathered}
     $$
     이다. 따라서 $\delta \to 0$일 때 $E_n(\delta)$는 $0$으로 수렴한다.
   - (ii) (매끄러운 꼴) $\sigma$가 $\frac{1}{4}$에서 $\frac{3}{4}$까지의 [[smooth-bump-functions|이음 함수]]이고 $|\sigma'| \le B$이면, $\eta_\delta(x) = \sigma(1 - \chi_\delta(x))$로 정한 $\eta_\delta : \mathbb{R}^n \to [0, 1]$은 매끄럽고, $C(0, \delta^2)$을 품는 열린집합에서 $0$이며, $\lVert x \rVert \ge \delta$이면 $\eta_\delta(x) = 1$이고
     $$
     \sum_{j=1}^{n} \int_{\mathbb{R}^n} (\partial_j\eta_\delta)^2 \le B^2 E_n(\delta)
     $$
     이다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The notation $\mathcal{R}^2(\Omega)$ is as in the entry on square-integrable functions on an open set, $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set, $\operatorname{res}_V$ as in the entry on restriction and extension by zero, and $\mathsf{D}_j u$ as in the entry on weak derivatives. Negligible relatively closed subsets are as in the entry on the integral over an open set, and if $N$ is one of $\Omega$, the element given by $g \in \mathcal{R}^2(\Omega - N)$ is also written $J_\Omega g$. Closed balls $C(p, r)$ and $\kappa_n = \operatorname{vol}(C(0, 1))$ are as in the entry on the volume of the $n$-ball.

**Line condition.** Let $j \in \{1, \dots, n\}$ and let $N$ be a negligible relatively closed subset of $\Omega$. Suppose that for every nondegenerate closed box $R$ contained in $\Omega$ the following holds: if $n = 1$, then $N \cap R$ is finite, and if $n \ge 2$, there is a set $Z$ of content zero in $\mathbb{R}^{n-1}$ such that every line parallel to the $j$-th axis, consisting of points whose coordinates other than the $j$-th do not lie in $Z$, meets $N \cap R$ in only finitely many points. Then we say that $N$ satisfies the **$j$-th line condition**. There may be no points of intersection. This name is introduced for use in this course.

1. (Continuously differentiable functions)
   - (i) If $f : \Omega \to \mathbb{R}$ is continuously differentiable and $f, \partial_j f \in \mathcal{R}^2(\Omega)$, then $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$. In particular this holds for all elements of $C_c^1(\Omega)$.
   - (ii) If $f \in \mathcal{R}^2(\Omega)$ is continuously differentiable and $\mathsf{D}_j(J_\Omega f)$ exists, then $\partial_j f \in \mathcal{R}^2(\Omega)$ and $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$.
   - (iii) If $f, g \in \mathcal{R}^2(\Omega)$ are continuous and $\mathsf{D}_j(J_\Omega f) = J_\Omega g$, then $\partial_j f$ exists at every point of $\Omega$ and $\partial_j f = g$.
2. (Functions with seams) Let $f : \Omega \to \mathbb{R}$ be continuous, let $N$ be a negligible relatively closed subset of $\Omega$, and let $f$ be continuously differentiable on $\Omega - N$. Suppose that $\partial_j f$ is bounded on $K - N$ for every compact set $K$ contained in $\Omega$.
   - (i) If $N$ satisfies the $j$-th line condition, $f \in \mathcal{R}^2(\Omega)$ and $\partial_j f \in \mathcal{R}^2(\Omega - N)$, then $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$. If $f$ vanishes outside some compact set contained in $\Omega$, the last two conditions hold automatically.
   - (ii) (Spheres) If $p \in \mathbb{R}^n$ and $r > 0$, then $\{x \in \Omega : \lVert x - p \rVert = r\}$ is a negligible relatively closed subset of $\Omega$ and satisfies the $j$-th line condition for all $j$.
   - (iii) (Hyperplanes) If $0 \ne \nu \in \mathbb{R}^n$ and $c \in \mathbb{R}$, then $\{x \in \Omega : \langle x, \nu \rangle = c\}$ is a negligible relatively closed subset of $\Omega$ and satisfies the $j$-th line condition for all $j$.
   - (iv) (Combining) Finite subsets of $\Omega$ are negligible and satisfy the $j$-th line condition for all $j$. So do the union of two sets satisfying the $j$-th line condition, and every negligible relatively closed subset of $\Omega$ contained in a set satisfying the $j$-th line condition.
3. (Points are invisible) Let $n \ge 2$ and let $S$ be a finite subset of $\Omega$.
   - (i) If $u, w \in \mathbf{L}^2(\Omega)$ satisfy $\mathsf{D}_j(\operatorname{res}_{\Omega - S} u) = \operatorname{res}_{\Omega - S} w$, then $\mathsf{D}_j u = w$.
   - (ii) If $f : \Omega - S \to \mathbb{R}$ is continuously differentiable and $f, \partial_j f \in \mathcal{R}^2(\Omega - S)$, then $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_j f)$. The function $f$ need not be bounded near the points of $S$.
4. (Functions with jumps) Let $V \subseteq \Omega$ be an open set such that $\partial V \cap \Omega$, for its boundary $\partial V$, is a negligible relatively closed subset of $\Omega$, and such that the indicator function $\chi_V$ is an element of $\mathcal{R}^2(\Omega)$.
   - (i) If $\mathsf{D}_j(J_\Omega\chi_V)$ exists, it is $0$.
   - (ii) Let $c \in \mathbb{R}$ and $V = \{x \in \Omega : x_j > c\}$. If $\Omega$ contains a point with $x_j = c$, then $\mathsf{D}_j(J_\Omega\chi_V)$ does not exist. If $k \ne j$, then $\mathsf{D}_k(J_\Omega\chi_V) = 0$.
   - (iii) If $V = B(p, r)$ and $C(p, r) \subseteq \Omega$, then $\mathsf{D}_j(J_\Omega\chi_V)$ does not exist for any $j$.
5. (Logarithmic cut-offs) Let $n \ge 2$ and $0 < \delta < 1$. For $x \in \mathbb{R}^n$ write $\rho = \lVert x \rVert$ and put
   $$
   \chi_\delta(x) = \begin{cases} 1 & (\rho \le \delta^2) \\ \dfrac{\ln(\delta/\rho)}{\ln(1/\delta)} & (\delta^2 \le \rho \le \delta) \\ 0 & (\delta \le \rho). \end{cases}
   $$
   The function $\chi_\delta : \mathbb{R}^n \to [0, 1]$ is continuous, and continuously differentiable outside $N_\delta = \{x : \lVert x \rVert \in \{\delta^2, \delta\}\}$.
   - (i) (Energy) We have $\mathsf{D}_j(J_{\mathbb{R}^n}\chi_\delta) = J_{\mathbb{R}^n}(\partial_j\chi_\delta)$, and writing $E_n(\delta) = \sum_{j=1}^{n} \int_{\mathbb{R}^n - N_\delta} (\partial_j\chi_\delta)^2$,
     $$
     \begin{gathered}
     E_2(\delta) = \frac{2\pi}{\ln(1/\delta)}, \\
     E_n(\delta) \le \frac{8\kappa_n\delta^{n-2}}{(\ln(1/\delta))^2} \quad (n \ge 3).
     \end{gathered}
     $$
     Hence $E_n(\delta)$ converges to $0$ as $\delta \to 0$.
   - (ii) (Smooth form) If $\sigma$ is a transition function from $\frac{1}{4}$ to $\frac{3}{4}$ with $|\sigma'| \le B$, then the function $\eta_\delta : \mathbb{R}^n \to [0, 1]$ defined by $\eta_\delta(x) = \sigma(1 - \chi_\delta(x))$ is smooth, vanishes on an open set containing $C(0, \delta^2)$, satisfies $\eta_\delta(x) = 1$ for $\lVert x \rVert \ge \delta$, and
     $$
     \sum_{j=1}^{n} \int_{\mathbb{R}^n} (\partial_j\eta_\delta)^2 \le B^2 E_n(\delta).
     $$
:::

## 직관

약한 도함수가 보통의 도함수를 넓힌 것이라면, 이미 미분할 수 있는 함수에서는 같은 답이 나와야 합니다. (1)이 그것을 확인합니다.

함수가 구면이나 평면을 따라 꺾여 있으면 그 위에서는 미분계수가 없습니다. 그러나 축에 평행한 직선을 따라가며 보면 꺾인 점은 몇 개뿐이고, 함수가 이어져 있으므로 꺾인 점을 지날 때 부분적분의 경계항이 서로 지워집니다. 그래서 꺾인 자리를 빼고 계산한 도함수가 약한 도함수입니다. 함수가 뛰면 경계항이 남고, 그 항은 면 위에만 놓여 있어서 $\mathbf{L}^2$의 원소로 나타낼 수 없습니다.

평면이나 공간에서는 점 하나가 너무 작아서, 그 둘레의 시험함수를 에너지를 거의 들이지 않고 $0$으로 누를 수 있습니다. 로그가 그 일을 합니다. 일차원에서는 이것이 되지 않습니다. 직선 위의 한 점은 직선을 둘로 끊기 때문입니다.

## 증명

:::idea
시험함수를 작은 상자에 놓인 것들로 나눈 뒤, $j$번째 축에 평행한 직선마다 $f\varphi$에 미적분의 기본정리를 쓴다. 점은 로그로 만든 매끄러운 함수 $\eta_\delta$를 시험함수에 곱해 지우고, $\delta \to 0$으로 보낸다.
:::

:::hint
(1)의 (ii)에서는 $\partial_jf$에 잘라내는 함수를 곱한 것을 시험하는 연속함수로 쓴다.
:::

:::hint
(5)에서 $n \ge 3$일 때는 두 구면 사이를 반지름이 반씩 줄어드는 껍질로 나눈다.
:::

:::hint
(4)의 (i)에서 $V$ 안과 $V$의 바깥에서 $\chi_V$는 각각 상수이다.
:::

:::proof
열린집합 위의 적분의 번호를 "적분 (1)", 제곱적분가능한 함수의 번호를 "제곱 (1)", [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 번호를 "반복 (1)"처럼 적는다.

**(2)의 (i).** $f$가 콤팩트 집합 $K$ 밖에서 $0$이면 $f$와 $\partial_jf$는 유계이고 $K$ 밖에서 $0$이므로 뒤의 두 조건은 제곱 (4)의 (iii)에서 나온다. 이때 $\partial_jf$를 $N$에서 $0$으로 둔 함수는 적분 (6)의 (iii)에 의해 상자마다 적분가능하다.

$\Omega$의 각 점이 폐포가 $\Omega$에 포함되는 열린 상자 $V$에 들므로, [[weak-derivative|약한 도함수]]의 (5)의 (ii)에 의해 $\Omega$를 그런 $V$로 바꾸어 증명하면 된다. 곧 닫힌 상자 $R \subseteq \Omega$의 내부가 $V$이고 $\varphi \in C_c^1(V)$라 하자. $N$에서 $\partial_jf = 0$으로 두고 $F = (\partial_jf)\varphi + f\partial_j\varphi$로 둔다. $F$는 $V$에서 유계이고 적분 (6)의 (iii)에 의해 상자마다 적분가능하다. 보일 것은 $\int_V F = 0$이다.

$n = 1$이면 $V$는 유계인 열린구간 $(a, b)$이고, $f\varphi$를 $a$와 $b$에서 $0$으로 둔 함수는 $[a, b]$에서 연속이며 유한집합 $N \cap R$ 밖에서 미분가능하고 도함수가 $F$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (3)의 (ii)에 의해 $\int_V F = 0$이다.

$n \ge 2$라 하자. 좌표의 순서를 바꾸는 사상은 행렬식의 절댓값이 $1$인 선형사상이므로 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 적분을 바꾸지 않는다. 그래서 $j = n$이라 하고 $V = V' \frown I$로 쓴다. $V'$은 $\mathbb{R}^{n-1}$의 열린 상자이고 $I = (a, b)$이다. 직선 조건의 $Z$를 폐포로 바꾸어도 [[set-of-content-zero|부피가 0 인 집합]]의 (3)에 의해 부피가 $0$이므로, $N' = \overline{Z} \cap V'$은 $V'$에서 뺄 수 있는 집합이다. $y \in V' - N'$이면 단면 $F_y$는 유계이고 유한 개의 점 밖에서 연속이므로 $I$에서 상자마다 적분가능하다. $|F| \le M$이면 상수 $M$은 유계인 구간 $I$에서 적분이 유한하므로, 반복 (3)에 의해 $F$를 $(V' - N') \frown I$로 제한한 함수는 단면 조건을 만족한다. 유계인 $V$에서 유계인 $F$는 절대적분가능하므로 반복 (5)에 의해
$$
\int_V F = \int_{V' - N'} \Bigl(\int_I F_y\Bigr)dy
$$
이다. $y \in V' - N'$이면 $t$에서의 값이 $(f\varphi)(y \frown te_1)$인 함수는 $I$의 콤팩트 집합 밖에서 $0$인 연속함수이고 유한 개의 점 밖에서 미분가능하며 도함수가 $F_y$이다. $n = 1$일 때와 같이 안쪽 적분은 $0$이다.

**(2)의 (ii), (iii), (iv).** 공은 조르당 가측이므로 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)에 의해 구면의 부피는 $0$이고, 구면을 뺀 집합은 열린집합이다. 직선은 구면과 많아야 두 점에서 만나므로 $Z = \emptyset$이면 된다. 초평면 $H$에서 $\nu_k \ne 0$인 $k$를 잡으면, 상자 $R$ 안의 $H$는 나머지 좌표의 연속함수의 그래프의 일부이고, 그 함수는 립시츠 연속이므로 $R$의 나머지 좌표를 한 변이 $1/m$ 이하인 상자로 나누면 부피의 합이 $1/m$의 상수배 이하인 상자들로 덮인다($n = 1$이면 $H$는 한 점이다). 그래서 $H \cap R$의 부피는 $0$이다. $\nu_j \ne 0$이면 $j$번째 축에 평행한 직선은 $H$와 한 점에서 만나므로 $Z = \emptyset$으로 둔다. $\nu_j = 0$이면 $n \ge 2$이고, $j$번째를 뺀 좌표가 $\mathbb{R}^{n-1}$의 초평면 $H'$에 드는 직선만 $H$와 만난다. $R$의 $j$번째를 뺀 좌표의 상자를 $R'$이라 하면 $H' \cap R'$의 부피는 $0$이므로 $Z = H' \cap R'$으로 둔다. $H'$에 들지만 $R'$에 들지 않는 좌표의 직선은 $R$과 만나지 않는다. (iv)의 유한집합은 적분 (6)의 (i)이고 $Z = \emptyset$이면 된다. 합집합에서는 두 $Z$의 합집합을 쓰고, 포함되는 집합에서는 같은 $Z$를 쓴다.

**(1).** (i) $\partial_jf$는 연속이므로 콤팩트 집합에서 유계이고, $N = \emptyset$으로 (2)의 (i)을 쓴다. (ii) $w = \mathsf{D}_j(J_\Omega f)$라 하자. (2)의 (i)의 증명은 $f$와 $\partial_jf$가 $\mathcal{R}^2(\Omega)$의 원소라는 것을 쓰지 않고 $\int_\Omega f\partial_j\varphi = -\int_\Omega (\partial_jf)\varphi$를 준다. 시험함수는 한 콤팩트 집합 밖에서 $0$이므로, 그것을 단위분할로 나누어 더하면 되기 때문이다. 따라서 모든 $\varphi \in C_c^1(\Omega)$에서
$$
\int_\Omega (\partial_jf)\varphi = \langle w, J_\Omega\varphi \rangle
$$
이다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)의 (iii)으로 어림하면 이 식은 모든 $\varphi \in C_c(\Omega)$에서 성립한다. $K \in \mathcal{K}(\Omega)$라 하고, $K$에서 $1$이고 $\Omega$의 콤팩트 집합 밖에서 $0$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$을 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에서 잡는다. $\varphi = \chi\partial_jf$로 두고 $A = \int_\Omega \chi(\partial_jf)^2$이라 하면 $\chi^2 \le \chi$이므로
$$
A = \langle w, J_\Omega\varphi \rangle \le \lVert w \rVert A^{1/2}
$$
이고 $\int_K (\partial_jf)^2 \le A \le \lVert w \rVert^2$이다. $K$는 아무것이나 되므로 $\partial_jf \in \mathcal{R}^2(\Omega)$이고, (i)에 의해 $w = J_\Omega(\partial_jf)$이다.

(iii) $u = J_\Omega f$라 하자. $x \in \Omega_{[\varepsilon]}$이면 $y$의 함수 $\varrho_\varepsilon(x - y)$의 $j$번째 편도함수는 $-(\partial_j\varrho_\varepsilon)(x - y)$이므로, 매끄럽게 하기의 (1)과 약한 도함수의 정의에 의해 $\partial_j(f^{[\varepsilon]})(x) = g^{[\varepsilon]}(x)$이다. $a \in \Omega$이고 $r > 0$이 $C(a, r) \subseteq \Omega$를 만족한다고 하자. $|t| \le r$이고 $\varepsilon$이 작으면
$$
\begin{aligned}
&f^{[\varepsilon]}(a + te_j) - f^{[\varepsilon]}(a) \\
&\quad = \int_0^t g^{[\varepsilon]}(a + se_j)\,ds
\end{aligned}
$$
이다. 매끄럽게 하기의 (4)의 (i)에 의해 $f^{[\varepsilon]}$과 $g^{[\varepsilon]}$은 $C(a, r)$에서 $f$와 $g$로 고르게 수렴하므로 $f(a + te_j) - f(a) = \int_0^t g(a + se_j)\,ds$이다. $g$가 연속이므로 $\partial_jf(a) = g(a)$이다.

**(5).** 두 반지름에서 식이 맞으므로 $\chi_\delta$는 연속이다. $N_\delta$ 밖에서는 상수이거나 $\ln$과 $\lVert x \rVert$의 합성이므로 연속미분가능하고, $\delta^2 < \lVert x \rVert < \delta$에서
$$
\partial_j\chi_\delta(x) = -\frac{x_j}{\lVert x \rVert^2\ln(1/\delta)}
$$
이며 나머지에서 $0$이다. $\partial_j\chi_\delta$는 유계이고 $\chi_\delta$는 $C(0, \delta)$ 밖에서 $0$이므로 (2)의 (i), (ii), (iv)에서 약한 도함수의 식이 나온다. 제곱의 합은 그 고리에서 $\lVert x \rVert^{-2}(\ln(1/\delta))^{-2}$이다. $n = 2$이면 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
E_2(\delta) &= \frac{2\pi}{(\ln(1/\delta))^2}\int_{\delta^2}^{\delta} \frac{d\rho}{\rho} \\
&= \frac{2\pi}{\ln(1/\delta)}
\end{aligned}
$$
이다. $n \ge 3$이라 하자. 고리는 $2^{-k-1}\delta \le \lVert x \rVert \le 2^{-k}\delta$인 껍질 유한 개($k = 0, 1, \dots, m$)로 덮인다. $k$번째 껍질에서 $\lVert x \rVert^{-2} \le 4^{k+1}\delta^{-2}$이고 부피는 $\kappa_n2^{-kn}\delta^n$ 이하이므로, 고리에서 $\lVert x \rVert^{-2}$의 적분은
$$
\begin{aligned}
&\sum_{k=0}^{m} 4^{k+1}\delta^{-2}\kappa_n2^{-kn}\delta^n \\
&\quad = 4\kappa_n\delta^{n-2}\sum_{k=0}^{m} 2^{-k(n-2)} \le 8\kappa_n\delta^{n-2}
\end{aligned}
$$
이하이다. $\delta \to 0$일 때 $\ln(1/\delta)$는 한없이 커지므로 $E_n(\delta)$는 $0$으로 수렴한다.

(ii) $1 - \chi_\delta$는 연속이고 $C(0, \delta^2)$에서 $0$이므로, $C(0, \delta^2)$을 품는 어떤 열린집합에서 $\frac{1}{4}$보다 작고 거기서 $\eta_\delta = 0$이다. $\lVert x \rVert \ge \delta$에서 $1 - \chi_\delta = 1$이므로 이 점들을 품는 어떤 열린집합에서 $\eta_\delta = 1$이다. 나머지 점은 $\delta^2 < \lVert x \rVert < \delta$에 있고 거기서 $\eta_\delta$는 매끄러운 함수의 합성이다. 그곳에서 $\partial_j\eta_\delta = -\sigma'(1 - \chi_\delta)\partial_j\chi_\delta$이고 다른 곳에서는 $0$이므로 부등식이 성립한다.

**(3).** (i) $S$의 점을 하나씩 더하면 되므로 $S = \{p\}$라 하자. $\varphi \in C_c^1(\Omega)$이고 $\eta(x) = \eta_\delta(x - p)$라 하면 $\eta\varphi$는 $\Omega - \{p\}$에 포함되는 콤팩트 집합 밖에서 $0$이므로 $C_c^1(\Omega - \{p\})$의 원소이다. 가정에 의해
$$
\begin{aligned}
&\langle u, J_\Omega(\eta\partial_j\varphi) \rangle + \langle u, J_\Omega(\varphi\partial_j\eta) \rangle \\
&\quad = -\langle w, J_\Omega(\eta\varphi) \rangle
\end{aligned}
$$
이다. $\delta \to 0$으로 보낸다. $1 - \eta$는 $C(p, \delta)$ 밖에서 $0$이므로 $\eta\partial_j\varphi$와 $\eta\varphi$가 주는 원소는 $\partial_j\varphi$와 $\varphi$가 주는 원소로 수렴한다. 둘째 항의 절댓값은 (5)에 의해 $\lVert u \rVert\sup|\varphi|\,B\,E_n(\delta)^{1/2}$ 이하이므로 $0$으로 수렴한다. 남는 것이 $\varphi$에서의 식이다.

(ii) $u = J_\Omega f$, $w = J_\Omega(\partial_jf)$로 둔다. 제한과 영 연장의 (1)에 의해 $\Omega - S$로의 제한은 $f$와 $\partial_jf$가 주는 원소이고, (1)의 (i)에 의해 (i)의 가정이 성립한다.

**(4).** (i) $w = \mathsf{D}_j(J_\Omega\chi_V)$라 하자. $W = \Omega - (V \cup \partial V)$로 두면 $V$와 $W$는 서로소인 열린집합이고 $\Omega - (V \cup W) = \partial V \cap \Omega$이다. 약한 도함수의 (5)의 (i)에 의해 $\operatorname{res}_V w = \mathsf{D}_j(J_V1)$이고, 상수함수 $1$은 $\mathcal{R}^2(V)$의 원소이므로 (1)의 (i)에 의해 이것은 $0$이다. $\chi_V$는 $W$에서 $0$이므로 $\operatorname{res}_W w = 0$이다. 제한과 영 연장의 (3)에 의해 $w = 0$이다.

따라서 (ii)의 앞부분과 (iii)에서는 $\int_V \partial_j\varphi \ne 0$인 $\varphi \in C_c^1(\Omega)$를 하나 찾으면 된다.

(iii) $C(p, r)$을 품는 열린집합에서 $1$인 $\chi \in C_c^\infty(\Omega)$를 잡고 $\varphi(x) = (x_j - p_j)\chi(x)$로 두면 $V$에서 $\partial_j\varphi = 1$이므로 적분은 $\kappa_nr^n > 0$이다.

(ii) $a \in \Omega$가 $a_j = c$를 만족한다고 하자. $\beta : \mathbb{R}^n \to [0, 1]$을 $C(a, r)$과 $B(a, 2r)$의 범프 함수라 하고 $C(a, 2r) \subseteq \Omega$라 하자. $\{x_j = c\}$는 뺄 수 있는 집합이므로 $V$는 가정을 만족한다. (2)의 (i)의 증명에서처럼 $j = n$으로 두고 $\beta$를 $0$으로 늘여 직선마다 적분하면
$$
\int_V \partial_j\beta = -\int_{\mathbb{R}^{n-1}} \beta(y \frown ce_1)\,dy
$$
이고, $\beta$는 $0$ 이상이며 $a$의 둘레에서 $1$이므로 이 값은 음수이다($n = 1$이면 값은 $-\beta(c) = -1$이다). $k \ne j$이면 $\varphi \in C_c^1(\Omega)$에서 $k$번째 축에 평행한 직선 위에서 $\chi_V$는 상수이므로, 먼저 $x_k$로 적분하면 $\int_\Omega \chi_V\partial_k\varphi = 0$이다.
:::

## 예시와 반례

:::example[원뿔]
$\Omega = B(0, 2) \subseteq \mathbb{R}^2$이고 $f(x) = \max\{1 - \lVert x \rVert, 0\}$이라 합시다. $f$는 원점과 단위원에서 꺾이고, $C(0, 1)$ 밖에서 $0$입니다. (2)의 (i), (ii), (iv)에 의해 약한 기울기는 $0 < \lVert x \rVert < 1$에서 $-x/\lVert x \rVert$이고 $\lVert x \rVert > 1$에서 $0$인 함수가 주는 원소입니다. 성분의 제곱의 적분을 더하면 $\pi$입니다.
:::

:::example[한 점에서 유계가 아닌 함수]
$\mathbb{R}^3$에서 $\Omega = B(0, 1)$이고 $f(x) = \lVert x \rVert^{-1/4}$이라 합시다. $f^2$의 적분은 $4\pi\int_0^1 \rho^{2 - 1/2}\,d\rho = \frac{8\pi}{5}$이고, $\sum_j (\partial_jf)^2 = \frac{1}{16}\lVert x \rVert^{-5/2}$의 적분은 $\frac{\pi}{4}\int_0^1 \rho^{-1/2}\,d\rho = \frac{\pi}{2}$입니다. (3)의 (ii)에 의해 보통의 도함수가 약한 도함수입니다.
:::

:::counterexample[일차원에서는 점이 보인다]
$\Omega = (-1, 1)$이고 $f$가 $(0, 1)$의 지시함수라 합시다. $\Omega - \{0\}$에서 $f' = 0$이므로 (3)의 (ii)의 다른 가정은 모두 성립하지만, (4)의 (ii)에 의해 $\mathsf{D}_1(J_\Omega f)$는 없습니다. (3)에서 $n \ge 2$라는 조건을 뺄 수 없습니다.
:::

:::counterexample[에너지가 무한한 경우]
$\mathbb{R}^2$에서 $\Omega = B(0, 1)$이고 $f(x) = \lVert x \rVert^{-1/2}$이라 합시다. $f^2$의 적분은 $2\pi\int_0^1 d\rho = 2\pi$이므로 $f$는 원소를 주지만, 기울기의 제곱 $\frac{1}{4}\lVert x \rVert^{-3}$의 적분은 $\infty$입니다. 약한 기울기가 있다면 $\Omega - \{0\}$에서 (1)의 (ii)에 의해 $\partial_jf$가 모두 $\mathcal{R}^2(\Omega - \{0\})$의 원소여야 하므로, 약한 기울기는 없습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$에서 $f(x) = |x_1| + |x_2|$의 약한 도함수는 무엇인가?]
유계인 $\Omega$에서 $f$는 두 좌표축에서만 꺾이는 연속함수이고, (2)의 (iii)과 (iv)에 의해 두 직선의 합집합은 직선 조건을 만족합니다. 따라서 $\mathsf{D}_j(J_\Omega f)$는 $x_j > 0$에서 $1$, $x_j < 0$에서 $-1$인 함수가 주는 원소입니다.
:::

:::check[$E_2(\delta)$를 $\frac{\pi}{10}$보다 작게 하려면 $\delta$를 얼마나 작게 해야 하는가?]
$\ln(1/\delta) > 20$이면 됩니다. 곧 $\delta < e^{-20}$이고, 이것은 약 $2 \times 10^{-9}$입니다. 평면에서 점을 지우는 에너지는 $0$으로 가지만 아주 느립니다.
:::
