---
title: 공의 바깥 문제를 급수로 풀기
title_en: Solving the Exterior Helmholtz Problem for a Ball by Series
aliases: [공의 바깥 헬름홀츠 문제, 방사하는 해의 급수 전개, 구면 한켈 함수 전개, exterior Helmholtz problem for a ball, multipole expansion of outgoing waves]
kind: method
field: partial-differential-equations
msc: ["35J05", "35P25", "33C55"]
level: grad
summary: 공의 표면에서 값이나 바깥쪽 미분이 주어졌을 때 밖으로 나가는 파동을 구면조화함수와 구면 한켈 함수의 급수로 적는 방법이다. 급수가 표면과 그 안쪽까지 수렴하는 조건, 먼 곳에서의 모양, 항을 몇 개 더해야 하는지를 함께 다루고, 방사하는 모든 해가 이런 급수로 적힌다는 것을 증명한다.
requires: [spherical-hankel-functions, radiation-condition, far-field-pattern, helmholtz-representation-formula, fundamental-solution-of-the-helmholtz-equation, uniqueness-for-exterior-helmholtz-problems, rellich-lemma-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, separation-for-the-helmholtz-equation, helmholtz-equation-in-a-ball, orthogonality-of-spherical-harmonics, explicit-spherical-harmonics, completeness-of-spherical-harmonics, addition-theorem-for-spherical-harmonics, spherical-mean-in-rn, plane-wave-expansion, weierstrass-m-test, cauchy-schwarz-inequality]
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "3.1절 식 (3.1)–(3.3) pp.4–5, Proposition 3.2 p.5; 4.1절 식 (4.3)–(4.12) pp.9–10"
    checked: original
    note: "공의 바깥에서 경계값이 주어진 문제의 해를 구면조화함수로 펼치고, 계수의 상미분방정식을 풀어 식 (4.12)의 비로 적는다. 출처는 모든 차원 n ≥ 2 와 실수부가 음이 아닌 파수 s 를 다루며 −Δu + s²u = 0 으로 적으므로 이 사이트의 k 는 s = −ik 이다. (1)의 급수는 식 (4.12)에 n = 3, s = −ik 를 넣은 것이고, 해가 하나뿐이라는 것은 Proposition 3.2 이다. 출처의 경계값은 분수 차수 소볼레프 공간의 것이다. 연속인 경계값에서 고르게 수렴한다는 (1)의 꼴과 (2)–(8)은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
(6)을 빼면 공간의 차원은 $3$이다. $k > 0$, $a > 0$, $E = \{x \in \mathbb{R}^3 : \lVert x \rVert > a\}$이고 $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$로 쓴다. $\mathsf{h}_n$과 $\mathfrak{z}_n(x) = x\mathsf{h}_n'(x)/\mathsf{h}_n(x)$는 [[spherical-hankel-functions|구면 한켈 함수]]의 것이고 $b_n$은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 계수이다. 연속함수 $f : \mathbb{S}^2 \to \mathbb{C}$의 $n$차 성분 $f_n$은 [[helmholtz-equation-in-a-ball|공의 헬름홀츠 방정식]]의 (2)에서처럼 $f_n = \sum_{j=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,j})\widehat{\mathsf{Y}}_{n,j}$이다. 구면 $\lVert x \rVert = a$의 함수 $g$의 성분은 $\omega$에서의 값이 $g(a\omega)$인 함수의 성분이고 $g_n$으로 쓰며, $|g_n|$의 최댓값은 $\mathbb{S}^2$에서 잰다.

**공의 바깥 문제의 급수 풀이**는 공의 표면의 자료에서 [[radiation-condition|방사하는 해]]를 얻는 다음 절차이다.

- **쓸 수 있는 때.** 물체가 공이고 표면의 값이나 바깥쪽 미분이 주어지며 그 성분을 계산할 수 있을 때. 표면의 둘레와 파장의 비인 $ka$가 아주 크지 않을 때.
- **첫째 단계.** 자료를 성분으로 펼친다.
- **둘째 단계.** 값이 주어졌으면 $n$차 성분을 $\mathsf{h}_n(ka)$로, 바깥쪽 미분이 주어졌으면 $k\mathsf{h}_n'(ka)$로 나눈다. 두 수는 $0$이 아니다. $\partial_ru + ik\beta u$가 주어졌고 $\beta$가 $\operatorname{Re}\beta \ge 0$인 상수이면 $k(\mathsf{h}_n'(ka) + i\beta\mathsf{h}_n(ka))$로 나눈다. 이 수도 $0$이 아니다.
- **셋째 단계.** 나눈 것에 $\mathsf{h}_n(kr)$를 곱하여 더한다.
- **넷째 단계.** 필요한 정확도에 맞추어 유한 개의 항에서 멈춘다((5)).
- **안 되는 때.** 물체가 공이 아닐 때. $ka$가 크면 답은 맞지만 항이 $ka$개보다 많이 필요하다. $n$이 $ka$보다 클 때의 $b_n(ka)$를 낮은 차수부터 점화식으로 구하면 자릿수를 잃는다.

다음이 성립한다.

1. (**값이 주어진 문제**) $g : \partial E \to \mathbb{C}$가 연속이고 $\sum_n\max|g_n| < \infty$라 하자.
   - (i) 급수
     $$
     u(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(ka)}\,g_n(\hat{x})
     $$
     는 $r \ge a$에서 고르게 절대수렴한다. $u$는 $\overline{E}$에서 연속이고 $E$에서 방사하는 해이며 $\partial E$에서 $g$와 같은 단 하나의 함수이다. 모든 편도함수의 급수도 $E$의 콤팩트 집합마다 고르게 수렴한다.
   - (ii) $\rho > 1$이고 $\sum_n\rho^n\max|g_n| < \infty$이면 급수는 $r > \frac{a}{\rho}$인 곳의 콤팩트 집합마다 편도함수까지 고르게 수렴하고 그곳에서 해이다. 따라서 $u$와 모든 편도함수가 $\overline{E}$의 연속함수로 넓혀진다.
2. (**바깥쪽 미분이 주어진 문제**) $h : \partial E \to \mathbb{C}$가 연속이고 $\sum_n\max|h_n| < \infty$라 하자.
   - (i)
     $$
     u(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{k\,\mathsf{h}_n'(ka)}\,h_n(\hat{x})
     $$
     는 $g_n = \frac{a}{\mathfrak{z}_n(ka)}h_n$인 (1)의 급수이고 $|g_n| \le a|h_n|$이다. $u$는 $\overline{E}$에서 연속이고 $E$에서 방사하는 해이며, $r \to a+$일 때 $\partial_ru(r\omega)$가 $\omega \in \mathbb{S}^2$에 대하여 고르게 $h(a\omega)$로 수렴하는 단 하나의 함수이다.
   - (ii) $\rho > 1$이고 $\sum_n\rho^n\max|h_n| < \infty$이면 (1)의 (ii)의 결론이 성립한다.
3. (**먼 곳에서의 모양**) (1)의 $u$의 [[far-field-pattern|먼 곳에서의 모양]]은
   $$
   A = \sum_{n=0}^{\infty}\frac{(-i)^{n+1}}{k\,\mathsf{h}_n(ka)}\,g_n
   $$
   이고 급수는 $\mathbb{S}^2$에서 고르게 절대수렴한다.
4. (**고르게 진동하는 공**) $g = 1$이면 $u = \frac{a}{r}e^{ik(r-a)}$이고 $A = ae^{-ika}$이다. $h = 1$이면
   $$
   u = \frac{a^2}{ika - 1}\cdot\frac{e^{ik(r-a)}}{r}
   $$
   이다.
5. (**멈춘 급수의 오차**) $N \ge 0$이고 $u_N$, $A_N$이 (1)과 (3)의 급수의 $n \le N$인 항의 합이면 $r \ge a$에서
   $$
   |u - u_N| \le \frac{a}{r}\sum_{n > N}\max|g_n|
   $$
   이다. 모든 $n$에서 $\max|g_n| \le (2n + 1)|b_n(ka)|$이면
   $$
   \begin{aligned}
   |u - u_N| &\le \frac{a}{r}\sum_{n > N}\frac{(ka)^n}{n!}, \\
   |A - A_N| &\le a\sum_{n > N}\Bigl(\frac{(ka)^n}{(2n - 1)!!}\Bigr)^2
   \end{aligned}
   $$
   이다.
6. (**방사하는 해의 극한**) 차원 $d$는 $2$ 또는 $3$, $R_0 \ge 0$이고 $(u_m)$은 $\{x \in \mathbb{R}^d : \lVert x \rVert > R_0\}$에서 방사하는 해의 열이라 하자. 이 집합의 콤팩트 집합마다 $(u_m)$이 $u$로 고르게 수렴하면 $u$도 방사하는 해이고, $u_m$의 먼 곳에서의 모양은 $u$의 것으로 $\mathbb{S}^{d-1}$에서 고르게 수렴한다.
7. (**방사하는 모든 해의 전개**) $R_1 > R_0 \ge 0$이고 $u$가 $\{x : \lVert x \rVert > R_0\}$에서 방사하는 해이며, $\omega \in \mathbb{S}^2$에서의 값이 $u(R_1\omega)$인 함수의 성분을 $g_n$이라 하자.
   - (i) $r > R_0$인 모든 $x$에서
     $$
     u(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(kR_1)}\,g_n(\hat{x})
     $$
     이고, 급수는 $\{x : \lVert x \rVert > R_0\}$의 콤팩트 집합마다 편도함수까지 고르게 수렴한다.
   - (ii) $\sum_n\rho^n\max|g_n| < \infty$인 $\rho > 1$이 있다.
8. (**비와 로그도함수의 어림**) $n$은 $0$ 이상인 정수이고 $s, t > 0$이라 하자.
   - (i) $n + 1 \ge 4s^2$이면 $\Bigl|\dfrac{\mathsf{h}_n(s)}{\mathsf{h}_n(t)}\Bigr| \le \sqrt{2}\,\Bigl(\dfrac{t}{s}\Bigr)^{n+1}$이다. $s < t$여도 된다.
   - (ii) $|\mathfrak{z}_n(t) + n + 1| \le t$이다.
:::

:::english
Except in (6) the space dimension is $3$. Let $k > 0$, $a > 0$, $E = \{x \in \mathbb{R}^3 : \lVert x \rVert > a\}$, $r = \lVert x \rVert$ and $\hat{x} = r^{-1}x$. The functions $\mathsf{h}_n$ and $\mathfrak{z}_n(x) = x\mathsf{h}_n'(x)/\mathsf{h}_n(x)$ are the spherical Hankel functions and their logarithmic derivatives, and $b_n$ are the coefficients of the Legendre expansion of a plane wave. The component of degree $n$ of a continuous $f : \mathbb{S}^2 \to \mathbb{C}$ is $f_n = \sum_{j=-n}^{n}\mathsf{m}(f\,\widehat{\mathsf{Y}}_{n,j})\widehat{\mathsf{Y}}_{n,j}$. The components $g_n$ of a function $g$ on the sphere $\lVert x \rVert = a$ are those of the function with value $g(a\omega)$ at $\omega$, and the maximum of $|g_n|$ is taken over $\mathbb{S}^2$.

The **series solution of the exterior problem for a ball** produces an outgoing solution from data on the surface of the ball.

- **When to use it.** The obstacle is a ball, the values or the outward derivative are given on the surface, their components can be computed, and $ka$, the ratio of the circumference to the wavelength, is not very large.
- **Step 1.** Expand the data into components.
- **Step 2.** Divide the component of degree $n$ by $\mathsf{h}_n(ka)$ if values are given, and by $k\mathsf{h}_n'(ka)$ if the outward derivative is given. Neither number is $0$. If $\partial_ru + ik\beta u$ is given with a constant $\beta$, $\operatorname{Re}\beta \ge 0$, divide by $k(\mathsf{h}_n'(ka) + i\beta\mathsf{h}_n(ka))$, which is also not $0$.
- **Step 3.** Multiply by $\mathsf{h}_n(kr)$ and add.
- **Step 4.** Stop after finitely many terms, according to the accuracy needed (see (5)).
- **When it fails.** The obstacle is not a ball. For large $ka$ the answer is right but more than $ka$ terms are needed. Computing $b_n(ka)$ for $n$ larger than $ka$ by the recurrence from low degrees loses digits.

The following hold.

1. (**Given values**) Let $g : \partial E \to \mathbb{C}$ be continuous with $\sum_n\max|g_n| < \infty$.
   - (i) The series
     $$
     u(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(ka)}\,g_n(\hat{x})
     $$
     converges absolutely and uniformly for $r \ge a$. It is the only function that is continuous on $\overline{E}$, an outgoing solution in $E$, and equal to $g$ on $\partial E$. The series of all partial derivatives converge uniformly on compact subsets of $E$.
   - (ii) If $\rho > 1$ and $\sum_n\rho^n\max|g_n| < \infty$, the series converges with all derivatives uniformly on compact subsets of $r > \frac{a}{\rho}$ and is a solution there. Hence $u$ and all its partial derivatives extend continuously to $\overline{E}$.
2. (**Given outward derivative**) Let $h : \partial E \to \mathbb{C}$ be continuous with $\sum_n\max|h_n| < \infty$.
   - (i) The function
     $$
     u(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{k\,\mathsf{h}_n'(ka)}\,h_n(\hat{x})
     $$
     is the series of (1) with $g_n = \frac{a}{\mathfrak{z}_n(ka)}h_n$, and $|g_n| \le a|h_n|$. It is the only function that is continuous on $\overline{E}$, an outgoing solution in $E$, and such that $\partial_ru(r\omega) \to h(a\omega)$ uniformly in $\omega \in \mathbb{S}^2$ as $r \to a+$.
   - (ii) If $\rho > 1$ and $\sum_n\rho^n\max|h_n| < \infty$, the conclusion of (1)(ii) holds.
3. (**Far field pattern**) The far field pattern of $u$ in (1) is
   $$
   A = \sum_{n=0}^{\infty}\frac{(-i)^{n+1}}{k\,\mathsf{h}_n(ka)}\,g_n ,
   $$
   and the series converges absolutely and uniformly on $\mathbb{S}^2$.
4. (**Uniformly vibrating ball**) If $g = 1$, then $u = \frac{a}{r}e^{ik(r-a)}$ and $A = ae^{-ika}$. If $h = 1$, then
   $$
   u = \frac{a^2}{ika - 1}\cdot\frac{e^{ik(r-a)}}{r} .
   $$
5. (**Truncation error**) Let $N \ge 0$ and let $u_N$, $A_N$ be the sums of the terms $n \le N$ in (1) and (3). For $r \ge a$,
   $$
   |u - u_N| \le \frac{a}{r}\sum_{n > N}\max|g_n| .
   $$
   If $\max|g_n| \le (2n + 1)|b_n(ka)|$ for all $n$, then
   $$
   \begin{aligned}
   |u - u_N| &\le \frac{a}{r}\sum_{n > N}\frac{(ka)^n}{n!}, \\
   |A - A_N| &\le a\sum_{n > N}\Bigl(\frac{(ka)^n}{(2n - 1)!!}\Bigr)^2 .
   \end{aligned}
   $$
6. (**Limits of outgoing solutions**) Let the dimension $d$ be $2$ or $3$, $R_0 \ge 0$, and let $(u_m)$ be a sequence of outgoing solutions in $\{x \in \mathbb{R}^d : \lVert x \rVert > R_0\}$. If $(u_m)$ converges to $u$ uniformly on compact subsets of this set, then $u$ is an outgoing solution, and the far field patterns of the $u_m$ converge uniformly on $\mathbb{S}^{d-1}$ to that of $u$.
7. (**Expansion of every outgoing solution**) Let $R_1 > R_0 \ge 0$, let $u$ be an outgoing solution in $\{x : \lVert x \rVert > R_0\}$, and let $g_n$ be the components of the function with value $u(R_1\omega)$ at $\omega \in \mathbb{S}^2$.
   - (i) For all $x$ with $r > R_0$,
     $$
     u(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(kR_1)}\,g_n(\hat{x}) ,
     $$
     and the series converges with all derivatives uniformly on compact subsets of $\{x : \lVert x \rVert > R_0\}$.
   - (ii) There is $\rho > 1$ with $\sum_n\rho^n\max|g_n| < \infty$.
8. (**Bounds for ratios and logarithmic derivatives**) Let $n \ge 0$ be an integer and $s, t > 0$.
   - (i) If $n + 1 \ge 4s^2$, then $\Bigl|\dfrac{\mathsf{h}_n(s)}{\mathsf{h}_n(t)}\Bigr| \le \sqrt{2}\,\Bigl(\dfrac{t}{s}\Bigr)^{n+1}$, also when $s < t$.
   - (ii) $|\mathfrak{z}_n(t) + n + 1| \le t$.
:::

## 직관

공의 표면이 어떤 무늬로 떨린다고 합시다. 무늬를 구면조화함수로 나누면 차수 $n$은 표면을 따라 얼마나 잘게 바뀌는지를 잽니다. 무늬 하나마다 밖으로 나가는 파동은 하나뿐이고 그 반지름 부분이 $\mathsf{h}_n(kr)$입니다. 그래서 표면에서의 크기를 맞추어 더하기만 하면 됩니다.

안쪽 문제와 견주면 좋은 점이 하나 있습니다. 공 안에서는 나누는 수 $b_n(ka)$가 $0$이 될 수 있었고 그것이 공명이었습니다. 바깥에서는 $\mathsf{h}_n(ka)$가 $0$이 되는 일이 없습니다. 밖으로 나가는 파동은 에너지를 계속 가져가므로 갇혀서 울릴 수 없습니다.

차수가 $ka$보다 훨씬 크면 무늬가 파장보다 잘게 바뀝니다. 그런 무늬는 이웃한 부분이 서로 지워서 멀리 나가지 못합니다. 비 $\mathsf{h}_n(kr)/\mathsf{h}_n(ka)$가 표면 가까이에서 $(a/r)^{n+1}$처럼 줄어드는 것이 그 모습입니다. 그래서 멀리서 보이는 것은 대략 $ka$개의 차수뿐이고, 급수를 그보다 조금 더 더하고 멈추어도 됩니다.

(7)은 이 방법이 공에만 쓰이지 않는 까닭입니다. 물체의 모양이 어떻든, 물체를 둘러싼 구면 밖에서는 파동이 이 급수입니다.

## 왜 올바른가

**(8).** $n + 1 \ge 4s^2$이면 구면 한켈 함수의 (4)의 (ii)에서 $1 - \frac{2s^2}{n+1} \ge \frac12$이므로 $|\mathsf{h}_n(s)| \le \sqrt{2}\,(2n - 1)!!\,s^{-n-1}$입니다. 같은 (ii)에서 $|\mathsf{h}_n(t)| \ge (2n - 1)!!\,t^{-n-1}$이므로 (i)이 나옵니다. (ii)는 $n = 0$이면 $\mathfrak{z}_0(t) + 1 = it$에서 등식입니다. $n \ge 1$이면 구면 한켈 함수의 (1)의 (iii)에서
$$
\mathfrak{z}_n(t) + n + 1 = \frac{t\,\mathsf{h}_{n-1}(t)}{\mathsf{h}_n(t)}
$$
입니다. 구면 한켈 함수의 (3)의 수 $c_j$는 $j$를 정하면 $n$에 대하여 줄지 않습니다. $(n - j)(n + j + 1) = n(n + 1) - j(j + 1)$이기 때문입니다. 그러므로 $|\mathsf{h}_{n-1}(t)| \le |\mathsf{h}_n(t)|$입니다.

**(6).** [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 $u$는 해이고 편도함수도 콤팩트 집합마다 고르게 수렴합니다. $r_0 > R_0$을 잡고 $S = \{y : \lVert y \rVert = r_0\}$이라 합시다. $S$에서 $|u_m|$과 $|\partial_ju_m|$은 모두 $m$과 상관없는 수 $M$ 이하입니다. [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (2)를 $D = B(0, r_0)$에 쓰면 $\lVert x \rVert > r_0$에서
$$
\begin{aligned}
&u_m(x) = \int_S\bigl(u_m\,\partial_{\nu(y)}\Phi_k(x - y) \\
&\qquad - \Phi_k(x - y)\,\partial_\nu u_m\bigr)\,d\sigma(y)
\end{aligned}
$$
입니다. $r = \lVert x \rVert \ge 2r_0$이고 $z = x - y$이면 $\lVert\hat{z} - \hat{x}\rVert \le \frac{2r_0}{r}$이고 $\lVert z \rVert \ge \frac r2$입니다. [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]의 (5)에 의해 $|\Phi_k(z)| \le Cr^{-(d-1)/2}$이고, $\Phi_k$의 일계와 이계 편도함수는 $ik\hat{z}_j\Phi_k$와 $-k^2\hat{z}_i\hat{z}_j\Phi_k$에서 $Cr^{-(d+1)/2}$ 이하로 벗어납니다. 적분 안의 두 함수 $\Phi_k(x - y)$와 $\partial_{\nu(y)}\Phi_k(x - y)$에 $x$에 대한 $\partial_r - ik$를 적용하면 주된 부분은 차례로
$$
\begin{aligned}
&ik(\langle\hat{x}, \hat{z}\rangle - 1)\Phi_k(z), \\
&k^2(\langle\hat{x}, \hat{z}\rangle - 1)\langle\nu, \hat{z}\rangle\Phi_k(z)
\end{aligned}
$$
이고 $|\langle\hat{x}, \hat{z}\rangle - 1| \le \frac{2r_0}{r}$입니다. 그러므로 $m$과 상관없는 $C'$이 있어 $|\partial_ru_m - iku_m| \le C'Mr^{-(d+1)/2}$입니다. $m$을 키우면 $u$도 같은 부등식을 만족하므로 방사 조건의 (1)에 의해 방사합니다. 먼 곳에서의 모양의 (1)의 (ii)는 모양을 $S$ 위의 $u$와 $\partial_\nu u$의 적분으로 적으므로, 모양도 고르게 수렴합니다.

**(1).** 구면 한켈 함수의 (4)의 (i)에 의해 $r \ge a$에서 항의 절댓값은 $\frac ar\max|g_n|$ 이하입니다. [[weierstrass-m-test|바이어슈트라스 판정법]]에 의해 급수는 $r \ge a$에서 고르게 절대수렴하고 합은 연속입니다. 부분합은 방사 조건의 (2)의 (ii)에 의해 방사하는 해이므로 (6)에 의해 $u$도 그렇습니다. 해석성의 (3)에서 편도함수의 수렴이 나옵니다. $r = a$에서 합은 $\sum_ng_n$이고 [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (6)에 의해 $g$입니다. 하나뿐인 것은 [[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (3)입니다.

(ii)에서 콤팩트 집합을 품는 껍질 $r_1 \le r \le r_2$, $r_1 > \frac a\rho$를 잡습니다. $n + 1 \ge 4k^2r_2^2$이면 (8)의 (i)에 의해 항의 절댓값은 $\sqrt{2}\,(a/r_1)^{n+1}\max|g_n| \le \sqrt{2}\,\rho^{n+1}\max|g_n|$입니다. 남은 항은 유한 개입니다. 항은 모두 $r > 0$에서 해이므로 다시 해석성의 (3)을 씁니다.

**(2).** $k\mathsf{h}_n'(ka) = \frac1a\mathfrak{z}_n(ka)\mathsf{h}_n(ka)$이고 구면 한켈 함수의 (5)에 의해 $|\mathfrak{z}_n(ka)| \ge 1$이므로 (1)의 급수입니다. $r > a$에서 항마다 미분하면
$$
\begin{aligned}
&\partial_ru(x) = \sum_{n=0}^{\infty}\frac ar \cdot \frac{\mathfrak{z}_n(kr)}{\mathfrak{z}_n(ka)} \\
&\qquad \cdot \frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(ka)}\,h_n(\hat{x})
\end{aligned}
$$
입니다. $a < r \le 2a$이면 (8)의 (ii)에 의해 $|\mathfrak{z}_n(kr)| \le n + 1 + 2ka$이고 $|\mathfrak{z}_n(ka)| \ge n + 1 - ka$입니다. 그래서 $h_n$의 계수는 $n$과 $r$에 상관없는 수로 눌리고 급수는 $a \le r \le 2a$에서 고르게 수렴합니다. 합은 연속이고 $r = a$에서 $\sum_nh_n = h$입니다. 그런 함수가 둘이면 차 $w$는 $\partial E$의 가까이에서 유계이고 $\partial_rw \to 0$이 고르게 성립합니다. 유량 $\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{w}\,\partial_rw)\,d\sigma$는 $r > a$와 상관없으므로(방사 조건의 (4)의 (i)) $r \to a+$의 극한인 $0$입니다. [[rellich-lemma-for-the-helmholtz-equation|헬름홀츠 방정식의 렐리히 보조정리]]의 (2)에 의해 $w = 0$입니다. (ii)는 $|g_n| \le a|h_n|$과 (1)의 (ii)입니다.

둘째 단계의 마지막 수는 $\mathsf{h}_n(ka)$로 나누면 $k\bigl(\frac{\mathfrak{z}_n(ka)}{ka} + i\beta\bigr)$이고, 괄호의 허수부는 $\frac{\operatorname{Im}\mathfrak{z}_n(ka)}{ka} + \operatorname{Re}\beta > 0$입니다.

**(3), (4).** $\mathsf{h}_n(kr)g_n(\hat{x})$의 모양은 $\frac{(-i)^{n+1}}{k}g_n$입니다(먼 곳에서의 모양의 (3)의 (ii)). (6)에 의해 부분합의 모양은 $A$로 고르게 수렴하고, $ka|\mathsf{h}_n(ka)| \ge 1$이므로 항의 절댓값은 $a\max|g_n|$ 이하입니다. (4)는 $\mathsf{h}_0(x) = -\frac{ie^{ix}}{x}$와 $\mathfrak{z}_0(ka) = ika - 1$을 넣은 것입니다.

**(5).** 첫 부등식은 (1)의 어림입니다. 평면파의 르장드르 전개의 (2)에서 $(2n + 1)|b_n(ka)| \le \frac{(ka)^n}{n!}$입니다. 모양의 항은 구면 한켈 함수의 (4)의 (iii)에 의해
$$
\begin{aligned}
&\frac{2n + 1}{k}\Bigl|\frac{b_n(ka)}{\mathsf{h}_n(ka)}\Bigr| \\
&\ \le \frac{(2n + 1)(ka)^{2n+1}}{k\,(2n + 1)!!\,(2n - 1)!!} \\
&\ = a\Bigl(\frac{(ka)^n}{(2n - 1)!!}\Bigr)^2
\end{aligned}
$$
이하입니다.

**(7).** $R_0 < R_2 < R_1$인 $R_2$를 잡고 $\omega$에서의 값이 $u(R_2\omega)$인 함수의 성분을 $f_n$, $|u|$의 $\lVert x \rVert = R_2$에서의 최댓값을 $M$이라 합시다. [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (6)에 의해 $f_n(\xi) = (2n + 1)\mathsf{m}_\omega(\operatorname{Leg}_n(\langle\xi, \omega\rangle)u(R_2\omega))$입니다. 그 (1)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에서 $[-1, 1]$ 위의 $|\operatorname{Leg}_n|$은 $1$ 이하이므로 $|f_n| \le (2n + 1)M$입니다. (8)의 (i)에 의해 급수
$$
v(x) = \sum_{n=0}^{\infty}\frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(kR_2)}\,f_n(\hat{x})
$$
는 $r > R_2$인 곳의 콤팩트 집합마다 고르게 수렴합니다. 렐리히 보조정리의 (4)의 (i)에 의해 $Y$가 $n$차 구면조화함수이면 $\mathsf{m}_\omega(u(r\omega)Y(\omega))$는 $r > R_0$에서 $\mathsf{h}_n(kr)$의 상수배입니다. 그러므로 $r > R_2$마다 $u$와 $v$의 성분이 같고, 완비성의 (5)에 의해 $u = v$입니다. 특히 $g_n = \frac{\mathsf{h}_n(kR_1)}{\mathsf{h}_n(kR_2)}f_n$이므로 이 급수는 (i)의 급수와 항마다 같습니다. $R_2$는 $R_0$에 얼마든지 가깝게 잡을 수 있으므로 (i)이 나옵니다. 또 $n$이 크면 $\max|g_n| \le \sqrt{2}\,(R_2/R_1)^{n+1}(2n + 1)M$이므로 $1 < \rho < \frac{R_1}{R_2}$이면 (ii)가 성립합니다.

## 예시와 반례

:::example[항을 몇 개 더해야 하나]
표면의 값이 평면파 $e^{ik\langle x, d\rangle}$($\lVert d \rVert = 1$)이면 평면파의 르장드르 전개의 (3)에 의해 $\max|g_n| = (2n + 1)|b_n(ka)|$입니다. 먼 곳에서의 모양의 오차를 $10^{-8}a$보다 작게 하는 가장 작은 $N$을 (5)의 부등식으로 구하면 $ka = 1, 5, 10, 20$에서 차례로 $5, 13, 20, 35$입니다. 항의 크기를 직접 더해 구해도 $5, 12, 19, 32$로 거의 같습니다. 표면에서의 오차를 $10^{-8}$보다 작게 하려면 더 많이 더해야 해서, 항의 크기를 직접 더하면 $9, 18, 26, 40$입니다. 표면 가까이에만 있고 멀리 나가지 못하는 부분까지 맞추어야 하기 때문입니다.
:::

:::example[표면이 고르게 떨리는 작은 공]
공의 표면이 바깥쪽으로 고르게 떨려 $\partial_ru = h$가 상수이면 (4)에서 $|u| = \frac{a^2|h|}{r\sqrt{1 + (ka)^2}}$입니다. $ka$가 작으면 $r = a$에서 거의 $a|h|$입니다. 압력의 진폭이 $u$일 때 표면의 속도의 크기는 $\frac{|h|}{\sigma\rho_0}$이므로, 같은 속도로 떨리면 $|h|$는 진동수에 비례합니다. 작은 스피커가 낮은 소리를 내기 어려운 까닭입니다. 표면의 속도의 크기를 $V$라 하면 $ka$가 작을 때 $r$만큼 떨어진 곳의 압력은 약 $\frac{\sigma\rho_0a^2V}{r}$입니다.
:::

:::counterexample[낮은 차수부터 점화식으로 구한 b_n]
$b_{n+1}(x) = \frac{2n + 1}{x}b_n(x) - b_{n-1}(x)$를 $x = 1$, $b_0 = \sin 1$, $b_1 = \sin 1 - \cos 1$에서 시작하여 보통의 배정밀도로 계산하면 $b_8$은 $2.818 \times 10^{-8}$이 나옵니다. 맞는 값은 $2.826 \times 10^{-8}$입니다. $b_{12}$는 $-1.3 \times 10^{-5}$이 나오는데 맞는 값은 $1.2 \times 10^{-13}$입니다. 점화식은 $\mathsf{y}_n$도 만족합니다. 그래서 시작할 때의 반올림 오차가 빠르게 커지는 $\mathsf{y}_n$을 타고 자랍니다. $\mathsf{h}_n$ 자체를 구할 때에는 같은 점화식을 써도 됩니다.
:::

:::counterexample[항을 ka 개보다 적게 더하기]
$ka = 20$이고 표면의 값이 평면파 $-e^{ik\langle x, d\rangle}$이라 합시다. $a = 1$일 때 $N = 10$에서 멈추면 $\hat{x} = d$인 쪽의 모양의 오차는 약 $8.4$입니다. $|A(d)|$가 약 $11.6$이므로 답의 모습이 없습니다. $N = 20$이면 오차가 약 $0.69$, $N = 25$이면 약 $0.0016$입니다. $N$이 $ka$에 가까워질 때까지는 답이 크게 틀리고, $ka$를 넘으면 오차가 빠르게 줄어듭니다.
:::

## 확인 질문

:::check[표면의 값이 2차 구면조화함수 하나이면 해는 몇 항인가요?]
한 항입니다. $u(x) = \frac{\mathsf{h}_2(kr)}{\mathsf{h}_2(ka)}g(\hat{x})$이고 방향에 따른 모양은 모든 거리에서 같습니다.
:::

:::check[(7)을 물체가 공이 아닌 산란파에 쓰려면 R₀ 을 어떻게 잡나요?]
물체가 원점을 중심으로 하는 반지름 $R_0$인 공 안에 들어가게 잡습니다. 급수가 맞는다는 것은 $r > R_0$에서만 얻습니다. 물체의 표면이 그 공 안쪽에 있으면 표면까지 수렴하는지는 (7)로 알 수 없습니다.
:::
