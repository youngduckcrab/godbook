---
title: 푸아송 방정식 한 문제를 여러 방법으로 풀기
title_en: One Poisson Problem by Several Methods
aliases: [여러 방법의 비교, 반원판의 디리클레 문제, 이차식 경계값의 푸아송 방정식, comparison of solution methods, Dirichlet problem on a half disc]
kind: proposition
field: partial-differential-equations
msc: ["35J05", "35J25", "35C10"]
level: grad
summary: "같은 문제를 두세 가지 방법으로 풀어 답이 같은 함수라는 것을 증명하고, 수를 얻는 데 드는 품을 견준다. 정사각형에서 −lap u = 1 은 겹급수와 홑급수와 비교 함수로, 호에서 1 이고 지름에서 0 인 반원판의 문제는 각과 급수와 반사한 원판의 푸아송 적분으로, 이차식 경계값을 준 공의 문제는 눈으로 찾은 식과 푸아송 핵으로 푼다."
requires: [rate-of-eigenfunction-expansions, eigenfunction-expansion-for-the-poisson-equation, torsion-of-a-square-bar, maximum-principle-on-a-compact-set, separation-of-variables-for-laplace-equation, classical-solvability-of-the-poisson-problem, green-function-of-a-bounded-domain, reflection-principle-in-rn, dirichlet-problem-on-a-disc, poisson-kernel, poisson-kernel-of-a-ball, spherical-mean-in-rn, harmonic-function-in-rn, vector-fields-and-forms, interior-and-closure, boundary, open-ball, l2-space-of-an-open-set, classical-and-weak-solutions, weierstrass-m-test, uniform-limit-of-continuous-maps, uniform-convergence-and-integral, hyperbolic-cosine-and-sine, standard-inner-product]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "직사각형의 고유값 문제와 고유함수 laplace.tex:5779–5895, 반사 원리 laplace.tex:3588–3674, 단위공의 그린 함수와 푸아송 핵, 존재 정리 laplace.tex:2430–2719, 일반의 공의 식과 증명 laplace.tex:2721–3031"
    checked: original
    note: "출처에서 가져온 것은 직사각형의 고유함수, 평평한 경계에서 홀함수로 늘리는 반사 원리, 공의 푸아송 적분이다. 공의 푸아송 적분은 출처가 단위공에서 그린 함수를 구해 얻은 뒤 중심과 반지름을 바꾸어 일반의 공에서 적고 증명한다. 이 항목은 세 문제를 골라 여러 방법의 답을 나란히 놓고 같은 함수라는 것을 (1)–(5)에서 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\overline{\Omega}$와 $\partial\Omega$는 [[interior-and-closure|폐포]]와 [[boundary|경계]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다. $\arctan : \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$는 탄젠트의 역함수이다. 급수의 첨자 $m$, $k$는 홀수인 자연수에서만 움직인다. 부호는 $-\operatorname{lap} u = f$로 적는다.

**정사각형.** $Q = (0, 1)^2$이고 $c = (\frac{1}{2}, \frac{1}{2})$이다. $\overline{Q}$에서 연속이고 $Q$에서 두 번 연속미분가능하며 $Q$에서 $-\operatorname{lap} u = 1$, $\partial Q$에서 $u = 0$인 함수 $u$를 찾는다.

1. (**정사각형의 두 급수**) 그런 $u$는 정확히 하나 있고, $\overline{Q}$의 모든 점에서 다음 둘과 같다.
   - (i) (겹급수)
     $$
     \sum_{m, k}\frac{16\sin(m\pi x)\sin(k\pi y)}{\pi^4mk(m^2 + k^2)}
     $$
   - (ii) (홑급수)
     $$
     \begin{aligned}
     &\frac{x(1 - x)}{2} - \sum_{m}\frac{4\sin(m\pi x)}{\pi^3m^3} \\
     &\qquad \cdot \frac{\cosh\bigl(m\pi(y - \frac{1}{2})\bigr)}{\cosh(m\pi/2)}
     \end{aligned}
     $$

   두 급수는 $\overline{Q}$에서 고르게 절대수렴한다.
2. (**정사각형의 어림**) $u$가 (1)의 함수라 하자.
   - (i) (비교) $z \in Q$이고 $s > 0$이며 $B(z, s) \subseteq Q$이면
     $$
     \begin{aligned}
     \frac{s^2}{4} &\le u(z) \\
     &\le \frac{1}{4}\Bigl(\frac{1}{2} - \lVert z - c \rVert^2\Bigr)
     \end{aligned}
     $$
     이다. 특히 $\frac{1}{16} \le u(c) \le \frac{1}{8}$이다.
   - (ii) (홑급수의 세 항) $0.07367 < u(c) < 0.07368$이다.
   - (iii) (적분) $\frac{32}{\pi^6} \le \int_Q u$이고 $0.0351 < \int_Q u < 0.0352$이다.

**반원판.** 평면의 점을 $(x, y)$로 쓰고
$$
\begin{aligned}
K &= \{(x, y) : x^2 + y^2 \le 1,\ y \ge 0\}, \\
A &= \{(1, 0), (-1, 0)\}
\end{aligned}
$$
라 하자. $K - A$에서 연속이고 유계이며 $K$의 내부에서 조화이고, $x^2 + y^2 = 1$, $y > 0$인 점에서 $1$, $-1 < x < 1$인 점 $(x, 0)$에서 $0$인 함수 $u$를 찾는다.

3. (**반원판의 해는 하나이다**) 그런 $u$는 정확히 하나 있고 $0 \le u \le 1$이다.
4. (**반원판의 세 식**) $u$가 (3)의 함수라 하자.
   - (i) (각) $K - A$에서
     $$
     \begin{aligned}
     &u(x, y) = \frac{2}{\pi}\arctan\frac{y}{1 + x} \\
     &\qquad + \frac{2}{\pi}\arctan\frac{y}{1 - x}
     \end{aligned}
     $$
     이고, $x^2 + y^2 < 1$이면 이 값은
     $$
     \frac{2}{\pi}\arctan\frac{2y}{1 - x^2 - y^2}
     $$
     이다.
   - (ii) (급수) $0 \le r < 1$, $0 \le \theta \le \pi$이면
     $$
     \begin{aligned}
     &u(r\cos\theta, r\sin\theta) \\
     &\quad = \frac{4}{\pi}\sum_{k}\frac{r^k\sin(k\theta)}{k}
     \end{aligned}
     $$
     이고, 홀수 $M$까지의 항만 더한 것과의 차의 크기는
     $$
     \frac{4r^{M+2}}{\pi(M + 2)(1 - r^2)}
     $$
     이하이다.
   - (iii) (반사한 원판) $\mathfrak{p}_r$가 [[poisson-kernel|원판의 푸아송 핵]]이고 $r$, $\theta$가 (ii)와 같으면
     $$
     \begin{aligned}
     &u(r\cos\theta, r\sin\theta) \\
     &\ = \frac{1}{2\pi}\int_0^\pi\bigl(\mathfrak{p}_r(\theta - t) \\
     &\qquad\qquad - \mathfrak{p}_r(\theta + t)\bigr)\,dt
     \end{aligned}
     $$
     이다.

   특히 $0 \le t < 1$이면 $u(0, t) = \frac{4}{\pi}\arctan t$이다.

**공.** $n$은 자연수, $R > 0$이고 $S$는 실수를 성분으로 하는 $n \times n$ 대칭행렬, $\operatorname{tr}S$는 대각성분의 합, $b \in \mathbb{R}^n$, $\gamma$와 $\beta$는 실수이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고 $q(x) = \langle Sx, x \rangle + \langle b, x \rangle + \beta$로 둔다. 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], 핵 $\operatorname{Poi}_R$는 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 것이다.

5. (**이차식 자료**) $C(0, R)$에서 연속이고 $B(0, R)$에서 두 번 연속미분가능하며 $B(0, R)$에서 $-\operatorname{lap} u = \gamma$, $\lVert x \rVert = R$인 점에서 $u = q$인 함수 $u$는 정확히 하나 있고
   $$
   \begin{aligned}
   &u(x) = q(x) \\
   &\quad + \frac{2\operatorname{tr}S + \gamma}{2n}\bigl(R^2 - \lVert x \rVert^2\bigr)
   \end{aligned}
   $$
   이다. $x \in B(0, R)$이면 이 값은 푸아송 적분으로 쓴
   $$
   \begin{aligned}
   &\mathsf{m}\bigl(q(R\omega)\operatorname{Poi}_R(x, \omega)\bigr) \\
   &\quad + \frac{\gamma}{2n}\bigl(R^2 - \lVert x \rVert^2\bigr)
   \end{aligned}
   $$
   과 같다.
:::

:::english
Write the equation as $-\operatorname{lap} u = f$. Let $\arctan : \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$ be the inverse of the tangent. The indices $m$, $k$ run over the odd natural numbers only.

**The square.** Let $Q = (0, 1)^2$ and $c = (\frac{1}{2}, \frac{1}{2})$. We look for $u$ continuous on $\overline{Q}$ and $C^2$ in $Q$ with $-\operatorname{lap} u = 1$ in $Q$ and $u = 0$ on $\partial Q$.

1. (Two series) There is exactly one such $u$, and on $\overline{Q}$ it equals both
   - (i) the double series
     $$
     \sum_{m, k}\frac{16\sin(m\pi x)\sin(k\pi y)}{\pi^4mk(m^2 + k^2)}
     $$
   - (ii) and the single series
     $$
     \begin{aligned}
     &\frac{x(1 - x)}{2} - \sum_{m}\frac{4\sin(m\pi x)}{\pi^3m^3} \\
     &\qquad \cdot \frac{\cosh\bigl(m\pi(y - \frac{1}{2})\bigr)}{\cosh(m\pi/2)}.
     \end{aligned}
     $$

   Both converge absolutely and uniformly on $\overline{Q}$.
2. (Bounds) Let $u$ be the function in (1). (i) If $z \in Q$, $s > 0$ and $B(z, s) \subseteq Q$, then $\frac{s^2}{4} \le u(z) \le \frac{1}{4}(\frac{1}{2} - \lVert z - c \rVert^2)$; in particular $\frac{1}{16} \le u(c) \le \frac{1}{8}$. (ii) $0.07367 < u(c) < 0.07368$. (iii) $\frac{32}{\pi^6} \le \int_Q u$ and $0.0351 < \int_Q u < 0.0352$.

**The half disc.** Let $K = \{x^2 + y^2 \le 1,\ y \ge 0\}$ and $A = \{(1, 0), (-1, 0)\}$. We look for $u$ continuous and bounded on $K - A$, harmonic in the interior of $K$, equal to $1$ where $x^2 + y^2 = 1$, $y > 0$, and to $0$ at $(x, 0)$ with $-1 < x < 1$.

3. (Uniqueness) There is exactly one such $u$, and $0 \le u \le 1$.
4. (Three formulas) Let $u$ be the function in (3).
   - (i) (Angles) On $K - A$,
     $$
     \begin{aligned}
     &u(x, y) = \frac{2}{\pi}\arctan\frac{y}{1 + x} \\
     &\qquad + \frac{2}{\pi}\arctan\frac{y}{1 - x},
     \end{aligned}
     $$
     and for $x^2 + y^2 < 1$ this equals $\frac{2}{\pi}\arctan\frac{2y}{1 - x^2 - y^2}$.
   - (ii) (Series) For $0 \le r < 1$ and $0 \le \theta \le \pi$,
     $$
     \begin{aligned}
     &u(r\cos\theta, r\sin\theta) \\
     &\quad = \frac{4}{\pi}\sum_{k}\frac{r^k\sin(k\theta)}{k},
     \end{aligned}
     $$
     and the sum of the terms up to an odd $M$ differs from it by at most $\frac{4r^{M+2}}{\pi(M + 2)(1 - r^2)}$.
   - (iii) (Reflected disc) With the Poisson kernel $\mathfrak{p}_r$ of the disc and $r$, $\theta$ as in (ii),
     $$
     \begin{aligned}
     &u(r\cos\theta, r\sin\theta) \\
     &\ = \frac{1}{2\pi}\int_0^\pi\bigl(\mathfrak{p}_r(\theta - t) \\
     &\qquad\qquad - \mathfrak{p}_r(\theta + t)\bigr)\,dt.
     \end{aligned}
     $$

   In particular $u(0, t) = \frac{4}{\pi}\arctan t$ for $0 \le t < 1$.

**The ball.** Let $n$ be a natural number, $R > 0$, $S$ a real symmetric $n \times n$ matrix with trace $\operatorname{tr}S$, $b \in \mathbb{R}^n$, $\gamma, \beta \in \mathbb{R}$, and $q(x) = \langle Sx, x \rangle + \langle b, x \rangle + \beta$. Let $\mathsf{m}$ be the mean over the unit sphere and $\operatorname{Poi}_R$ the Poisson kernel of the ball.

5. (Quadratic data) There is exactly one $u$, continuous on $C(0, R)$ and $C^2$ in $B(0, R)$, with $-\operatorname{lap} u = \gamma$ in $B(0, R)$ and $u = q$ where $\lVert x \rVert = R$, namely
   $$
   \begin{aligned}
   &u(x) = q(x) \\
   &\quad + \frac{2\operatorname{tr}S + \gamma}{2n}\bigl(R^2 - \lVert x \rVert^2\bigr).
   \end{aligned}
   $$
   For $x \in B(0, R)$ this equals the expression with the Poisson integral
   $$
   \begin{aligned}
   &\mathsf{m}\bigl(q(R\omega)\operatorname{Poi}_R(x, \omega)\bigr) \\
   &\quad + \frac{\gamma}{2n}\bigl(R^2 - \lVert x \rVert^2\bigr).
   \end{aligned}
   $$
:::

## 직관

여러 방법으로 푼 답이 같다는 것은 어떻게 알까요? 식을 서로 바꾸어 보일 필요는 없습니다. 해가 하나뿐이라는 것을 먼저 증명해 두면, 방법마다 나온 식이 방정식과 경계 조건을 만족하는지만 보면 됩니다. 그러면 전혀 다르게 생긴 급수와 적분이 저절로 같아집니다.

식이 같은 함수를 나타내도 쓸모는 다릅니다. 정사각형의 겹급수는 적기 쉽지만 천천히 수렴합니다. 한 방향만 전개한 홑급수는 먼저 $x(1 - x)/2$라는 특수해를 빼는 생각이 필요한 대신, 가운데에서 항이 지수로 작아집니다. 세 항까지 더하면 오차가 $10^{-7}$보다 작습니다. 비교 함수는 참값을 주지 않지만 종이 한 줄로 $\frac{1}{16}$과 $\frac{1}{8}$ 사이라는 것을 알려 줍니다. 급수를 잘못 적었을 때 그것을 잡아내는 데는 이 한 줄이 가장 빠릅니다.

반원판에서 지름 위의 점 $(-1, 0)$과 $(1, 0)$에서 점 $P$를 바라보는 각을 생각해 봅시다. $P$가 지름 위에 있으면 두 각은 모두 $0$입니다. $P$가 호 위에 있으면 지름에 대한 원주각이 직각이므로 두 각의 합이 $\frac{\pi}{2}$입니다. 각은 평면의 조화함수이니 합을 $\frac{\pi}{2}$로 나눈 것이 답입니다. 이것이 (4)의 (i)이고, $\frac{1 + z}{1 - z}$라는 등각사상이 반원판을 사분면으로 보낸다는 말과 같습니다.

공에서는 경계값인 이차식 $q$를 안으로 그대로 늘려 보고, 라플라시안이 어긋난 만큼을 경계에서 $0$인 $R^2 - \lVert x \rVert^2$으로 메웁니다. 적분은 한 번도 하지 않습니다. 오히려 이 답에서 푸아송 핵의 적분값을 얻습니다.

## 증명

:::idea
세 문제 모두 유일성을 먼저 확보하고, 식마다 방정식과 경계 조건을 확인합니다. 정사각형과 공에서는 최대 원리가, 꼭짓점에서 자료가 뛰는 반원판에서는 변수분리 항목의 유계인 해의 유일성이 그 일을 합니다. 반원판의 적분식은 해를 아래쪽으로 홀함수로 늘려 원판의 조화함수로 만들고, 조금 작은 원판에서 푸아송 적분을 쓴 뒤 반지름을 키워 얻습니다. 급수는 그 적분에 핵의 코사인 급수를 넣은 것입니다.
:::

:::hint
겹급수의 합이 연속이라는 것을 먼저 보이고, 그것이 주는 $\mathbf{L}^2$의 원소를 약한 해와 견주십시오.
:::

:::hint
$s, t > 0$이고 $st = 1$이면 $\arctan s + \arctan t = \frac{\pi}{2}$입니다. 반원판의 호 위에서 $\frac{y}{1 + x}$와 $\frac{y}{1 - x}$의 곱을 계산해 보십시오.
:::

:::hint
$\mathfrak{p}_r(\theta - t) - \mathfrak{p}_r(\theta + t)$를 코사인의 급수로 적고 $t$에 대해 $0$부터 $\pi$까지 적분하십시오.
:::

:::proof
**(1).** 두 함수가 조건을 만족하면 라플라시안과 경계값이 같으므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)를 $K = \overline{Q}$에 써서 같다. [[rate-of-eigenfunction-expansions|고유함수 전개의 수렴 속도]]의 (4)에 의해 (ii)의 합은 $\overline{Q}$에서 연속이고 $Q$에서 매끄러우며 $Q$에서 $-\operatorname{lap} u = 1$, $\partial Q$에서 $0$이고, 급수는 고르게 절대수렴한다. 따라서 $u$는 있고 (ii)와 같다.

(i)의 항의 크기는 $m^2 + k^2 \ge 2mk$에 의해 $\frac{8}{\pi^4m^2k^2}$ 이하이고 이 수들의 합은 유한하다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]과 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]에 의해 (i)은 $\overline{Q}$에서 고르게 절대수렴하고 그 합 $w$는 연속이며 $\partial Q$에서 $0$이다. $f = J_Q1$이라 하자. 홀수 $m$에서 $\int_0^1\sin(m\pi x)\,dx = \frac{2}{m\pi}$이고 짝수 $m$에서 $0$이므로, [[eigenfunction-expansion-for-the-poisson-equation|푸아송 방정식의 고유함수 전개]]의 (3)의 (i)에서 $\mu = 0$으로 둔 계수는 $m$, $k$가 모두 홀수이면
$$
\begin{aligned}
&4 \cdot \frac{2}{m\pi} \cdot \frac{2}{k\pi} \cdot \frac{1}{\pi^2(m^2 + k^2)} \\
&\quad = \frac{16}{\pi^4mk(m^2 + k^2)}
\end{aligned}
$$
이고 아니면 $0$이다. 그러므로 $-\operatorname{lap} u = f$의 약한 해는 (i)의 항이 주는 원소의 $\mathbf{L}^2(Q)$에서의 합이다. $Q$의 넓이가 유한하므로 고르게 수렴하는 급수는 $\mathbf{L}^2(Q)$에서도 수렴하고, 약한 해는 $J_Qw$이다. 한편 $u$는 $\overline{Q}$에서 연속이고 $\partial Q$에서 $0$이며 $-\operatorname{lap} u = 1$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_Qu$도 같은 문제의 약한 해이다. 약한 해는 하나이므로(고유함수 전개의 (1). 고윳값은 모두 양수이므로 $\mu = 0$은 고윳값이 아니다) $J_Qu = J_Qw$이고, [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)에 의해 $Q$에서 $u = w$이다. $\partial Q$에서는 둘 다 $0$이다.

**(2).** (i) $\operatorname{lap} u = -1 \le 0$이므로 콤팩트 집합의 최대 원리의 (2)의 (ii)에 의해 $\overline{Q}$에서 $u \ge 0$이다. $B(z, s) \subseteq Q$이면 $C(z, s) \subseteq \overline{Q}$이다. $v(x) = \frac{1}{4}(s^2 - \lVert x - z \rVert^2)$은 평면에서 $\operatorname{lap} v = -1$이므로 $u - v$는 $C(z, s)$에서 연속이고 안에서 조화이며 경계에서 $u - 0 \ge 0$이다. 같은 정리의 (3)의 (i)에 의해 $z$에서 $u(z) - \frac{s^2}{4} \ge 0$이다. 위쪽은 $\overline{Q} \subseteq C(c, \frac{1}{\sqrt{2}})$이므로 같은 정리의 (5)를 $n = 2$, $\beta = 0$, $M = 1$, $\rho^2 = \frac{1}{2}$로 쓴 것이다. $z = c$이면 $s = \frac{1}{2}$로 둘 수 있다.

(ii) (1)의 (ii)에 $x = y = \frac{1}{2}$을 넣으면
$$
\begin{aligned}
u(c) &= \frac{1}{8} - \sum_m(-1)^{(m-1)/2}t_m, \\
t_m &= \frac{4}{\pi^3m^3\cosh(m\pi/2)}
\end{aligned}
$$
이다. $t_m$은 양수이고 $m$이 커질 때 $0$으로 줄어든다. 부호가 번갈아 바뀌므로 이웃한 항을 묶으면
$$
\begin{aligned}
\frac{1}{8} - t_1 + t_3 - t_5 &< u(c) \\
&< \frac{1}{8} - t_1 + t_3
\end{aligned}
$$
이다. $t_1 \approx 0.0514137$, $t_3 \approx 0.0000858$, $t_5 \approx 0.0000008$이므로 왼쪽은 $0.073671$, 오른쪽은 $0.073672$에 가깝고 둘 다 $0.07367$과 $0.07368$ 사이이다.

(iii) [[torsion-of-a-square-bar|정사각형 막대의 비틀림]]의 비틀림 함수는 $-\operatorname{lap} w = 2$의 해이므로 $a = 1$일 때 $2u$가 준다. 따라서 $\mathsf{T}(Q) = 2\int_Q2u = 4\int_Q u$이다. 그 항목의 (3)에서 $\mathsf{T}(Q) \ge \frac{128}{\pi^6}$이고, (2)에서 $0.1405 < \mathsf{T}(Q) < 0.1407$이므로 $4$로 나누면 된다.

**(3).** $O = \operatorname{Int}K = \{x^2 + y^2 < 1,\ y > 0\}$은 볼록하므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)에 의해 모든 경계점에서 바깥 공 조건을 만족하고, [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 (6)과 (7)에 의해 $C(\partial K)$의 모든 원소에 대하여 $K$의 디리클레 문제가 풀린다. 주어진 자료는 $\partial K - A$에서 연속이고 $\partial K - A$의 두 조각 위에서 상수 $1$과 $0$이다. [[separation-of-variables-for-laplace-equation|라플라스 방정식의 변수분리]]의 (4)의 (i), (ii)를 $n = 2$와 두 점 $A$에 쓰면 $u$는 정확히 하나 있다. $2u - 1$은 자료 $\pm1$의 유계인 해이므로 같은 (ii)에 의해 $|2u - 1| \le 1$이고 $0 \le u \le 1$이다.

**(4)의 (i).** $x > 0$인 반평면에서 $\alpha(x, y) = \arctan\frac{y}{x}$라 하자. $\arctan'(s) = \frac{1}{1 + s^2}$이므로
$$
\begin{aligned}
\partial_x\alpha &= -\frac{y}{x^2 + y^2}, \\
\partial_y\alpha &= \frac{x}{x^2 + y^2}
\end{aligned}
$$
이고, 한 번 더 미분하면 $\partial_x\partial_x\alpha = \frac{2xy}{(x^2 + y^2)^2} = -\partial_y\partial_y\alpha$이므로 $\alpha$는 조화이다. $K - A$에서는 $-1 < x < 1$이므로 $\alpha(1 + x, y)$와 $\alpha(1 - x, y)$가 정해지고 연속이다. 평행이동과 $x$의 부호를 바꾸는 반사는 라플라시안을 바꾸지 않으므로 둘은 $O$에서 조화이다. 따라서 (i)의 오른쪽 $U$는 $K - A$에서 연속이고 $|U| \le 2$이며 $O$에서 조화이다. $y = 0$이면 $U = 0$이다. $x^2 + y^2 = 1$이고 $y > 0$이면
$$
\frac{y}{1 + x} \cdot \frac{y}{1 - x} = \frac{y^2}{1 - x^2} = 1
$$
이다. $s > 0$이면 $\arctan s + \arctan\frac{1}{s} = \frac{\pi}{2}$이므로 $U = 1$이다. (3)에 의해 $U = u$이다.

$x^2 + y^2 < 1$, $y \ge 0$이면 $a = \arctan\frac{y}{1 + x}$와 $a' = \arctan\frac{y}{1 - x}$는 $0$ 이상 $\frac{\pi}{2}$ 미만이고 $\tan a\tan a' = \frac{y^2}{1 - x^2} < 1$이다. 그래서 $\cos(a + a') = \cos a\cos a'(1 - \tan a\tan a') > 0$이고 $0 \le a + a' < \frac{\pi}{2}$이다. 탄젠트의 덧셈정리에 의해
$$
\begin{aligned}
\tan(a + a') &= \frac{2y/(1 - x^2)}{1 - y^2/(1 - x^2)} \\
&= \frac{2y}{1 - x^2 - y^2}
\end{aligned}
$$
이므로 둘째 식이 나온다.

**(4)의 (iii).** $u$를 $B(0, 1) \cap \{y \ge 0\}$으로 제한하면 연속이고 $y > 0$에서 조화이며 $y = 0$에서 $0$이다. [[reflection-principle-in-rn|ℝⁿ 의 반사 원리]]의 (1)에 의해 $y < 0$에서 $\tilde{u}(x, y) = -u(x, -y)$로 늘린 $\tilde{u}$는 $B(0, 1)$에서 조화이다. $0 < s < 1$이라 하자. $C(0, s)$에서 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (i)과 (2)를 쓰면
$$
\begin{aligned}
&\tilde{u}(sr\cos\theta, sr\sin\theta) = \frac{1}{2\pi}\int_{-\pi}^{\pi} \\
&\quad \mathfrak{p}_r(\theta - t)\,\tilde{u}(s\cos t, s\sin t)\,dt
\end{aligned}
$$
이다. $-\pi \le t \le 0$인 부분에서 $t$를 $-t$로 바꾸면 $0 \le \theta \le \pi$일 때
$$
\begin{aligned}
&u(sr\cos\theta, sr\sin\theta) \\
&\ = \frac{1}{2\pi}\int_0^\pi\bigl(\mathfrak{p}_r(\theta - t) - \mathfrak{p}_r(\theta + t)\bigr) \\
&\qquad\qquad \cdot u(s\cos t, s\sin t)\,dt
\end{aligned}
$$
이다. $r$, $\theta$를 고정하고 $s \to 1$로 보낸다. 왼쪽은 $u(r\cos\theta, r\sin\theta)$로 간다. 오른쪽에서 핵의 차의 크기는 [[poisson-kernel|원판의 푸아송 핵]]의 (1)에 의해 어떤 수 $P$ 이하이고 $0 \le u \le 1$이다. $0 < \eta < \frac{\pi}{2}$이면 $u$는 콤팩트 집합 $\{(s\cos t, s\sin t) : \frac{1}{2} \le s \le 1,\ \eta \le t \le \pi - \eta\}$에서 고르게 연속이므로 $u(s\cos t, s\sin t)$는 $\eta \le t \le \pi - \eta$에서 $1$로 고르게 수렴한다. 그러므로 $u(s\cos t, s\sin t)$를 $1$로 바꾼 적분과의 차는 $[\eta, \pi - \eta]$에서 $0$으로 가고 나머지 두 구간에서는 합하여 $2\eta P$ 이하이다. $\eta$는 얼마든지 작으므로 (iii)이 성립한다.

**(4)의 (ii).** 원판의 푸아송 핵의 (2)에 의해
$$
\begin{aligned}
&\mathfrak{p}_r(\theta - t) - \mathfrak{p}_r(\theta + t) \\
&\ = 2\sum_{j=1}^{\infty}r^j\bigl(\cos j(\theta - t) \\
&\qquad\qquad - \cos j(\theta + t)\bigr) \\
&\ = 4\sum_{j=1}^{\infty}r^j\sin(j\theta)\sin(jt)
\end{aligned}
$$
이고 $r < 1$이므로 $t$에 대하여 고르게 수렴한다. [[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)에 의해 항마다 적분할 수 있고, $\int_0^\pi\sin(jt)\,dt$는 $j$가 홀수이면 $\frac{2}{j}$, 짝수이면 $0$이다. (iii)에 넣으면 계수는 $\frac{1}{2\pi} \cdot 4 \cdot \frac{2}{k} = \frac{4}{\pi k}$이다. $M$보다 큰 홀수 $k$의 항의 크기의 합은
$$
\begin{aligned}
\frac{4}{\pi}\sum_{k \ge M + 2}\frac{r^k}{k} &\le \frac{4}{\pi(M + 2)}\sum_{k \ge M + 2}r^k \\
&= \frac{4r^{M+2}}{\pi(M + 2)(1 - r^2)}
\end{aligned}
$$
이하이다. 마지막 주장은 (i)에 $x = 0$, $y = t$를 넣은 것이다.

**(5).** $\operatorname{lap}\langle Sx, x \rangle = 2\operatorname{tr}S$이고 일차식의 라플라시안은 $0$이며 $\operatorname{lap}(R^2 - \lVert x \rVert^2) = -2n$이다. 따라서 첫 식의 라플라시안은 $2\operatorname{tr}S - (2\operatorname{tr}S + \gamma) = -\gamma$이고, $\lVert x \rVert = R$에서는 둘째 항이 사라져 $q$이다. 유일성은 콤팩트 집합의 최대 원리의 (4)이다. [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (2)에 의해 $\mathsf{m}(q(R\omega)\operatorname{Poi}_R(x, \omega))$는 구면에서 $q$와 같은 조화함수이므로, 둘째 식은 구면에서 $q$로 이어지고 라플라시안이 $-\gamma$인 함수이다. 유일성에 의해 둘은 같다.
:::

## 예시와 반례

:::example[정사각형의 가운데 값을 네 방법으로]
참값은 $u(c) \approx 0.0736714$입니다. 방법마다 몇 항, 몇 점을 써서 어디까지 가는지 적으면 다음과 같습니다. 유한요소는 간격 $1/N$의 격자 삼각형 분할을 쓴 것이고, 이때 격자점에서의 값은 5점 차분법의 값과 같습니다.

| 방법 | 쓴 양 | 가운데 값 |
|---|---|---|
| 겹급수 | $1$항 ($m, k \le 1$) | $0.08213$ |
| 겹급수 | $16$항 ($m, k \le 7$) | $0.07344$ |
| 겹급수 | $64$항 ($m, k \le 15$) | $0.07364$ |
| 홑급수 | $1$항 | $0.07359$ |
| 홑급수 | $2$항 | $0.07367$ |
| 5점 차분법, 유한요소 | $N = 2$, 미지수 $1$개 | $0.06250$ |
| 5점 차분법, 유한요소 | $N = 16$, 미지수 $225$개 | $0.07345$ |
| 5점 차분법, 유한요소 | $N = 128$, 미지수 $16129$개 | $0.07367$ |
| 비교 | 공식 하나 | $0.0625$ 이상 $0.125$ 이하 |

가운데에서는 홑급수가 압도적으로 빠릅니다. 대신 이 식은 직사각형이라는 모양과 오른쪽이 상수라는 것에 기댑니다. 오른쪽이 격자점에서 잰 수뿐이라면 표의 아래쪽 방법만 남습니다.
:::

:::example[반원판의 한 점에서]
점 $(0.3, 0.4)$에서 (4)의 (i)은
$$
\begin{aligned}
u &= \frac{2}{\pi}\arctan\frac{0.8}{1 - 0.25} \\
&= \frac{2}{\pi}\arctan\frac{16}{15} \approx 0.52053
\end{aligned}
$$
입니다. 급수로는 $r = \frac{1}{2}$, $\cos\theta = \frac{3}{5}$, $\sin\theta = \frac{4}{5}$입니다. $\sin3\theta = 3\sin\theta - 4\sin^3\theta = \frac{44}{125}$이므로 두 항의 합은
$$
\frac{4}{\pi}\Bigl(\frac{1}{2} \cdot \frac{4}{5} + \frac{1}{24} \cdot \frac{44}{125}\Bigr) \approx 0.5280
$$
입니다. (ii)의 나머지 어림은 $M = 3$에서 $\frac{4}{\pi} \cdot \frac{1}{32 \cdot 5 \cdot 0.75} \approx 0.0106$이고 실제의 차는 약 $0.0074$입니다. (iii)의 적분을 수치로 구해도 $0.52053$입니다.
:::

:::example[공의 이차식 자료]
$n = 3$, $R = 2$이고 구면에서 $q(x) = x_1x_2 + x_3^2$, 안에서 $-\operatorname{lap} u = 6$이라 합시다. $\operatorname{tr}S = 1$이므로 (5)의 상수는 $\frac{2 + 6}{6} = \frac{4}{3}$이고
$$
u(x) = x_1x_2 + x_3^2 + \frac{4}{3}\bigl(4 - \lVert x \rVert^2\bigr)
$$
입니다. 검산해 보면 $\operatorname{lap}(x_1x_2 + x_3^2) = 2$, $\operatorname{lap}$을 둘째 항에 쓰면 $-8$이므로 합은 $-6$입니다. 중심의 값은 $\frac{16}{3}$입니다. 이 가운데 $\frac{4}{3}$는 $q$의 구면 위의 평균이고 $4$는 오른쪽 $6$이 만든 몫입니다.
:::

:::counterexample[호에 가까운 점의 급수]
같은 반원판의 해라도 점이 호에 다가가면 급수는 쓸모가 줄어듭니다. 점 $(0, 0.99)$에서 (4)의 (i)은 $\frac{4}{\pi}\arctan0.99 \approx 0.99360$을 곧바로 줍니다. 급수는 첫 항이 $1.2605$이고, $k \le 9$까지 다섯 항을 더해도 $1.0506$, $k \le 99$까지 쉰 항을 더하면 $0.9913$입니다. 중심에 가까운 $(0, 0.5)$에서는 $k \le 9$까지 더하면 $0.59038$이고 참값 $0.59033$과 $0.00005$쯤 다릅니다. 식이 옳다는 것과 그 식으로 수를 얻기 쉽다는 것은 다릅니다.
:::

:::counterexample[유계라는 조건을 뺀 반원판]
(3)에서 "유계"를 빼면 해가 하나가 아닙니다. $(1, 0)$을 중심으로 하는 극좌표에서 생각해 봅시다. 단위원판은 이 점에서 반평면처럼 보이고, 반원판은 사분면처럼 보입니다. 실제로 $\zeta = \frac{1 + z}{1 - z}$는 반원판의 내부를 사분면 $\{\operatorname{Re}\zeta > 0, \operatorname{Im}\zeta > 0\}$으로 보냅니다. 사분면에서 $\operatorname{Im}(\zeta^2)$은 조화이고 두 변에서 $0$입니다. 그러므로
$$
h(z) = \operatorname{Im}\Bigl(\frac{1 + z}{1 - z}\Bigr)^2
$$
은 $K - \{(1, 0)\}$에서 연속이고 안에서 조화이며 호와 지름에서 $0$인, $0$이 아닌 함수입니다. 모든 실수 $\lambda$에서 $u + \lambda h$가 유계만 빼고 조건을 모두 만족합니다. $h$는 $(1, 0)$의 둘레에서 유계가 아닙니다.
:::

## 확인 질문

:::check[정사각형의 네 변에서 $u = 0$ 대신 $u = x$ 를 주면 (1)의 답은 어떻게 바뀌나요? 급수를 다시 구해야 하나요?]
다시 구하지 않아도 됩니다. $x$는 조화함수이므로 (1)의 $u$에 $x$를 더한 것이 $-\operatorname{lap}$이 $1$이고 경계에서 $x$인 함수이고, 최대 원리에 의해 이것뿐입니다. 가운데 값은 약 $0.0737 + 0.5$입니다.
:::

:::check[5점 차분법의 $N = 2$ 의 값과 (2)의 (i)의 아래 어림이 똑같이 $\frac{1}{16}$ 인 것은 차분법의 답이 늘 참값보다 작다는 뜻인가요?]
아닙니다. 두 수가 같은 것은 계산의 결과일 뿐이고, 이 항목에는 차분법의 답과 참값의 크기 순서를 말하는 진술이 없습니다. $-\operatorname{lap} u = 2\pi^2\sin(\pi x)\sin(\pi y)$에서는 거꾸로 차분법의 답이 참값보다 큽니다. $N = 2$이면 가운데 식이 $16U = 2\pi^2$이므로 $U \approx 1.23$이고 참값은 $1$입니다.
:::

:::check[$n = 1$, $R = 1$ 에서 (5)를 쓰면 어떤 식이 되나요? $S = (s)$, $b = 0$, $\beta = 0$ 으로 두십시오.]
$u(x) = sx^2 + \frac{2s + \gamma}{2}(1 - x^2) = s + \frac{\gamma}{2}(1 - x^2)$입니다. 양 끝의 값이 모두 $s$이므로 $\gamma = 0$이면 상수 $s$이고, $\gamma$의 몫은 $-u'' = \gamma$의 포물선입니다.
:::
