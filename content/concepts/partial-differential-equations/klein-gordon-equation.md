---
title: 클라인–고르돈 방정식
title_en: The Klein–Gordon Equation
aliases: [클라인-고르돈 방정식, 클라인 고든 방정식, 클라인-고든 방정식, 질량 항이 있는 파동방정식, 탄성 바닥 위의 줄, Klein–Gordon equation, Klein-Gordon equation, wave equation with a mass term]
kind: theorem
field: partial-differential-equations
msc: ["35L15", "35L05", "35C15", "81Q05"]
level: grad
summary: 파동방정식에 값에 비례하는 되돌리는 힘을 더한 클라인–고르돈 방정식을 푼다. 에너지가 보존되고 전파 속도가 여전히 c 라는 것, 전체 공간의 푸리에 표현, 줄에서 베셀 함수로 적은 정확한 식을 얻는다. 줄에서 파면이 지나간 뒤에는 상수가 아니라 줄어들며 떨리는 꼬리가 남는다는 것을 보인다.
requires: [wave-equation-in-several-dimensions, integral-on-an-open-set, method-of-descent, open-ball, bessel-function, derivative-and-monotonicity, fourier-representation-of-waves, fourier-transform-on-rn, oriented-integral, dalembert-formula, energy-in-a-backward-cone, finite-propagation-speed-of-waves, parameter-integrals-over-open-sets, fourier-transform-and-derivatives-on-rn, fourier-method-for-the-wave-equation, fundamental-theorem-of-calculus-second-form, leibniz-integral-rule, chain-rule-for-total-derivative, mean-value-theorem, bessel-function-asymptotics]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절의 예 (p.98)와 클라인–고르돈 방정식 (p.101); 11.4절, 식 (744)–(754) (pp.210–212); 11.6절, 식 (782)–(798) (pp.217–220)"
    checked: original
    note: "출처는 방정식과 그 분산 관계를 적고, n = 1 에서 푸리에 변환으로 형식적인 해를 적는다. 출처의 질량 항의 계수는 c², 전파 속도는 γ 로 적혀 있어 여기의 m, c 와 글자가 다르다. p.98 은 u_tt − u_xx + ρu = 0 을 ρ 의 부호를 가리지 않고 살핀다. (6)의 q 는 −ρ 이다. 11.6절은 속력이 γ 보다 작은 관찰자가 보는 크기가 시간의 제곱근에 반비례한다고 어림하며, 그 빠르기는 (4)와 같다. (1)–(4)와 (6)의 증명은 이 사이트에서 썼고 (5)는 이 사이트의 다른 항목에서 옮겼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$와 $m$은 양의 실수이다. 점 $(x, t)$, $\mathbb{R}^n \times I$와 $U \times I$에서의 해, 초깃값, $\operatorname{grad}$, $\operatorname{lap}$은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 방정식
$$
\partial_t\partial_tu = c^2\operatorname{lap} u - m^2u \quad (\ast)
$$
를 **클라인–고르돈 방정식**(Klein–Gordon equation)이라 한다([[method-of-descent|내려오는 방법]]의 (3)에서 이름을 붙인 방정식이다). $(\ast)$의 해는 $-m^2u$를 외력으로 보았을 때의 해를 말한다. $C(p, r)$, $B(p, r)$는 [[open-ball|닫힌 공과 열린 공]]이다.

$q$가 실수일 때 $(z, t) \in \mathbb{R}^2$에서
$$
k_q(z, t) = \mathcal{C}_0\Bigl(\frac{q}{4}\Bigl(t^2 - \frac{z^2}{c^2}\Bigr)\Bigr)
$$
로 둔다. $\mathcal{C}_0$, $\mathcal{C}_1$과 $\operatorname{J}_0$은 [[bessel-function|베셀 함수]]의 것이다. $k_q$는 매끄럽고
$$
\begin{aligned}
&\partial_tk_q(z, t) \\
&\ = \frac{qt}{2}\,\mathcal{C}_1\Bigl(\frac{q}{4}\Bigl(t^2 - \frac{z^2}{c^2}\Bigr)\Bigr)
\end{aligned}
$$
이다. $q = -m^2$이고 $|z| \le c|t|$이면
$$
k_q(z, t) = \operatorname{J}_0\Bigl(m\sqrt{t^2 - \frac{z^2}{c^2}}\Bigr)
$$
이다. 다음이 성립한다.

1. (**에너지와 전파 속도**)
   - (i) $p \in \mathbb{R}^n$, $t_0 > 0$, $U$는 $C(p, ct_0) \subseteq U$인 열린집합, $I$는 $[0, t_0] \subseteq I$인 구간이고 $u$가 $U \times I$에서 $(\ast)$의 해라 하자. $0 \le t < t_0$에서
     $$
     \begin{aligned}
     &\int_{B(p, c(t_0 - t))} \Bigl(\frac{1}{2}(\partial_tu)^2 \\
     &\quad + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2 \\
     &\quad + \frac{m^2}{2}u^2\Bigr)(x, t)\,dx
     \end{aligned}
     $$
     는 $t$에 대하여 [[derivative-and-monotonicity|단조감소]]이다.
   - (ii) $I$가 $0$을 품고 점을 둘 이상 갖는 구간이면, $\mathbb{R}^n \times I$에서 $(\ast)$의 해이고 초깃값이 같은 두 함수는 같다. $R \ge 0$이고 $\lVert x \rVert > R$에서 초깃값이 모두 $0$인 해는 $\lVert x \rVert \ge R + c|t|$에서 $0$이다.
   - (iii) (ii)의 뒷문장의 해에 대하여
     $$
     \begin{aligned}
     &\int_{\mathbb{R}^n} \Bigl(\frac{1}{2}(\partial_tu)^2 \\
     &\quad + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2 \\
     &\quad + \frac{m^2}{2}u^2\Bigr)(x, t)\,dx
     \end{aligned}
     $$
     는 $I$에서 상수이다.
2. (**푸리에 표현**) $(f, g)$가 [[fourier-representation-of-waves|파동방정식의 해의 푸리에 표현]]의 조건 (D)를 만족하고 $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + m^2}$이라 하자. 초깃값이 $f$, $g$인 $\mathbb{R}^n \times \mathbb{R}$에서의 $(\ast)$의 하나뿐인 해는
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \int_{\mathbb{R}^n} \Bigl(\mathsf{F}f(\xi)\cos(\omega(\xi)t) \\
   &\qquad + \mathsf{F}g(\xi)\,\frac{\sin(\omega(\xi)t)}{\omega(\xi)}\Bigr) \\
   &\qquad \cdot e^{2\pi i\langle x, \xi \rangle}\,d\xi
   \end{aligned}
   $$
   이다. $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]이다.
3. (**줄에서의 식**) $n = 1$, $f : \mathbb{R} \to \mathbb{R}$가 두 번, $g : \mathbb{R} \to \mathbb{R}$가 한 번 연속미분가능하다고 하자. 초깃값이 $f$, $g$인 $\mathbb{R} \times \mathbb{R}$에서의 $(\ast)$의 해는 정확히 하나이고, $q = -m^2$으로 두면 그것은
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \frac{f(x + ct) + f(x - ct)}{2} \\
   &\ + \frac{1}{2c}\int_{x - ct}^{x + ct} \bigl(g(y)\,k_q(x - y, t) \\
   &\qquad + f(y)\,\partial_tk_q(x - y, t)\bigr)\,dy \\
   &\hspace{12em} (\dagger)
   \end{aligned}
   $$
   이다. 적분은 [[oriented-integral|방향 있는 적분]]이고 $t < 0$이어도 된다.
4. (**뒤에 남는 떨림**) $n = 1$, $f = 0$, $R > 0$이고 $g$는 연속미분가능하며 $|y| > R$에서 $0$이라 하자. $G = \int_{-R}^{R} g$로 둔다. 실수 $x$마다 실수 $T \ge 1$과 $C$가 있어, $(\ast)$의 해 $u$는 모든 $t \ge T$에서
   $$
   \begin{aligned}
   &\Bigl| u(x, t) - \frac{G}{2c}\sqrt{\frac{2}{\pi mt}} \\
   &\quad \cdot \cos\Bigl(mt - \frac{\pi}{4}\Bigr) \Bigr| \le C\,t^{-3/2}
   \end{aligned}
   $$
   을 만족한다. $C$와 $T$는 $x$에 따라 달라도 된다.
5. (**한 차원 높은 파동**) $I$가 $0$을 품고 점을 둘 이상 갖는 구간이고 $v : \mathbb{R}^n \times I \to \mathbb{R}$가 함수라 하자. $x \in \mathbb{R}^n$, $y \in \mathbb{R}$에서
   $$
   \begin{aligned}
   &V(x_1, \dots, x_n, y, t) \\
   &\quad = \cos\Bigl(\frac{my}{c}\Bigr)v(x, t)
   \end{aligned}
   $$
   로 정한 $V$가 $\mathbb{R}^{n+1} \times I$에서 파동방정식의 해인 것은 정확히 $v$가 $\mathbb{R}^n \times I$에서 $(\ast)$의 해일 때이다.
6. (**부호를 가리지 않는 식**) $q$가 아무 실수이고 $f$, $g$가 (3)과 같다고 하자. $\mathbb{R} \times \mathbb{R}$에서
   $$
   \partial_t\partial_tu = c^2\,\partial_1\partial_1u + qu
   $$
   의 해이고 초깃값이 $f$, $g$인 함수는 정확히 하나이며, 그것은 이 $q$로 적은 $(\dagger)$이다. $q = 0$이면 [[dalembert-formula|달랑베르 식]]이다.
:::

:::english
Let $n$ be a natural number and $c, m > 0$. The equation $(\ast)$: $\partial_t\partial_tu = c^2\operatorname{lap} u - m^2u$ is the Klein–Gordon equation (named so already in the entry on the method of descent). Its solutions are solutions of the wave equation with $-m^2u$ regarded as the forcing term. For real $q$ put $k_q(z, t) = \mathcal{C}_0(\frac{q}{4}(t^2 - \frac{z^2}{c^2}))$, with $\mathcal{C}_0$, $\mathcal{C}_1$ and $\operatorname{J}_0$ from the entry on Bessel functions. It is smooth, $\partial_tk_q(z, t) = \frac{qt}{2}\mathcal{C}_1(\frac{q}{4}(t^2 - \frac{z^2}{c^2}))$, and for $q = -m^2$, $|z| \le c|t|$ it equals $\operatorname{J}_0(m\sqrt{t^2 - z^2/c^2})$.

1. (**Energy and propagation speed**) (i) Let $p \in \mathbb{R}^n$, $t_0 > 0$, $U$ open with $C(p, ct_0) \subseteq U$, $I$ an interval with $[0, t_0] \subseteq I$, and let $u$ solve $(\ast)$ on $U \times I$. Then the integral of $\frac12(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2 + \frac{m^2}{2}u^2$ over $B(p, c(t_0 - t))$ is decreasing in $t$ for $0 \le t < t_0$. (ii) If $I$ is an interval containing $0$ with at least two points, two solutions of $(\ast)$ on $\mathbb{R}^n \times I$ with the same initial data are equal. A solution whose initial data vanish for $\lVert x \rVert > R$, where $R \ge 0$, vanishes for $\lVert x \rVert \ge R + c|t|$. (iii) For such a solution the integral over $\mathbb{R}^n$ of the same density is constant on $I$.
2. (**Fourier representation**) Let $(f, g)$ satisfy condition (D) of the entry on the Fourier representation of waves, and put $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + m^2}$. The unique solution of $(\ast)$ on $\mathbb{R}^n \times \mathbb{R}$ with initial data $f$, $g$ is $u(x, t) = \int (\mathsf{F}f(\xi)\cos(\omega(\xi)t) + \mathsf{F}g(\xi)\frac{\sin(\omega(\xi)t)}{\omega(\xi)})e^{2\pi i\langle x, \xi \rangle}\,d\xi$.
3. (**Formula on the line**) Let $n = 1$, $f$ twice and $g$ once continuously differentiable. There is exactly one solution of $(\ast)$ on $\mathbb{R} \times \mathbb{R}$ with initial data $f$, $g$; with $q = -m^2$ it is given by $(\dagger)$: $u(x, t) = \frac12(f(x + ct) + f(x - ct)) + \frac{1}{2c}\int_{x - ct}^{x + ct} (g(y)k_q(x - y, t) + f(y)\partial_tk_q(x - y, t))\,dy$. The integral is oriented, and $t < 0$ is allowed.
4. (**Oscillation left behind**) Let $n = 1$, $f = 0$, $R > 0$, $g$ continuously differentiable and zero for $|y| > R$, and $G = \int_{-R}^{R} g$. For each real $x$ there are $T \ge 1$ and $C$ such that the solution satisfies $|u(x, t) - \frac{G}{2c}\sqrt{\frac{2}{\pi mt}}\cos(mt - \frac{\pi}{4})| \le Ct^{-3/2}$ for all $t \ge T$. Both $C$ and $T$ may depend on $x$.
5. (**Waves in one more dimension**) Let $I$ be an interval containing $0$ with at least two points and $v : \mathbb{R}^n \times I \to \mathbb{R}$ a function. Then $V(x_1, \dots, x_n, y, t) = \cos(my/c)v(x, t)$ solves the wave equation on $\mathbb{R}^{n+1} \times I$ exactly when $v$ solves $(\ast)$ on $\mathbb{R}^n \times I$.
6. (**Formula for either sign**) Let $q$ be any real number and $f$, $g$ as in (3). Exactly one function solves $\partial_t\partial_tu = c^2\partial_1\partial_1u + qu$ on $\mathbb{R} \times \mathbb{R}$ with initial data $f$, $g$, namely $(\dagger)$ with this $q$. For $q = 0$ it is d'Alembert's formula.
:::

## 직관

팽팽한 줄을 고무 바닥에 붙여 놓았다고 합시다. 줄이 들리면 바닥이 들린 만큼 되당깁니다. 이 되당기는 힘이 $-m^2u$입니다. 줄 전체를 나란히 들었다 놓으면, 보통의 줄은 그대로 떠 있지만 이 줄은 제자리를 중심으로 $\cos mt$로 떱니다. 물리학에서는 질량이 있는 입자의 장이 이 방정식을 따르고, 그래서 $m$을 질량이라 부릅니다.

바닥은 줄의 각 점을 따로 당길 뿐 이웃에게 소식을 전하지 않습니다. 그래서 소식이 퍼지는 가장 빠른 속력은 여전히 $c$입니다. (1)이 이것을 말합니다.

그런데 지나간 자리는 달라집니다. 보통의 줄을 한 번 때리면 두 파면이 지나간 뒤 줄은 조금 들린 채 조용합니다. 바닥이 있으면 들린 채로 있을 수 없어 떨기 시작하고, 떨림은 두 파면 사이 전체에 남습니다. (3)의 식에서 적분 안에 곱해진 $k_q$가 이 떨림이고, (4)는 오래 지난 뒤의 모습입니다. 빠르기는 $m$에 가깝고 크기는 $t^{-1/2}$으로 줄어듭니다. 에너지를 잃어서가 아니라 넓어지는 곳에 나누어져 줄어듭니다.

(5)는 이 방정식이 어디서 오는지를 달리 보여 줍니다. 내려오는 방법에서 보았듯이, 한 방향으로 $\cos(my/c)$의 모양을 유지하는 파동을 그 방향을 잊고 보면 클라인–고르돈 방정식을 따릅니다. 두 벽 사이에 갇힌 파동이 벽을 따라 나아갈 때 이런 일이 일어납니다.

(6)은 $q$가 양수일 때도 같은 식이 맞는다는 것입니다. 이때는 되당기는 힘이 아니라 밀어내는 힘이어서 떨리지 않고 커집니다. 이런 방정식은 마찰이 있는 줄을 지수함수로 바꾸어 적을 때 나타납니다.

## 증명

:::idea
(1)은 빛원뿔 안의 에너지의 계산에 $\frac{1}{2}m^2u^2$ 하나를 더한 것입니다. (3)과 (6)은 식을 방정식에 직접 넣어 확인합니다. 핵 $k_q$ 자신이 방정식의 해이고, 적분의 양 끝에서 생기는 항들은 서로 지워집니다.
:::

:::hint
$w = \frac{q}{4}(t^2 - z^2/c^2)$로 두면 $(\partial_tw)^2 - c^2(\partial_zw)^2 = qw$입니다. $\mathcal{C}_0 = \mathcal{C}_1 + w\,\mathcal{C}_2$를 함께 쓰세요.
:::

:::hint
(6)에서 적분의 두 끝과 적분 안에 모두 $x$와 $t$가 있습니다. 두 끝을 따로 떼어 네 변수의 함수로 만든 다음 연쇄법칙을 쓰면 됩니다.
:::

:::proof
**$k_q$의 식.** $\mathcal{C}_0' = \mathcal{C}_1$이므로(베셀 함수의 (1)의 (i)) $\partial_tk_q$의 식이 나온다. $s \ge 0$이면 $\operatorname{J}_0(s) = \mathcal{C}_0(-\frac{s^2}{4})$이므로 마지막 식이 나온다.

**(1)의 (i).** $B_t = B(p, c(t_0 - t))$, $\rho = c(t_0 - t)$라 하고 (i)의 적분을 $\Psi(t)$라 하자. $e_u = \frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$이다. [[energy-in-a-backward-cone|거꾸로 선 빛원뿔 안의 에너지]]의 (2)를 $h = -m^2u$로, (5)를 $w = \frac{1}{2}m^2u^2$으로 쓰면, $\Psi$는 $[0, t_0)$에서 연속이고 $0 < t < t_0$에서
$$
\begin{aligned}
&\Psi'(t) \\
&\ = \int_{B_t} (-m^2u\,\partial_tu + m^2u\,\partial_tu)\,dx \\
&\quad - c\,n\kappa_n\rho^{n-1}\bigl(\mathsf{m}(k_t) + \mathsf{m}(w_t)\bigr)
\end{aligned}
$$
이다. 이 줄의 $k_t$, $w_t$, $\mathsf{m}$, $\kappa_n$은 그 항목의 기호이고, $k_t$와 $w_t$의 값이 $0$ 이상이므로 두 평균도 그렇다. 따라서 $\Psi' \le 0$이고 $\Psi$는 단조감소이다($0$까지는 연속이라는 데서 나온다).

**(1)의 (ii).** [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도]]의 (2)와 (3)에서 $a = 0$, $b = 0$, $q = -m^2$, $h = 0$으로 둔 것이다.

**(1)의 (iii).** (ii)에 의해 $-m^2u$는 $I$에 포함되는 닫힌구간마다 그 위에서 어떤 공 밖에서 $0$이다. 전파 속도의 (4)를 $h = -m^2u$로 쓰면 $\int e_u$는 $I$에서 미분가능하고 도함수는 $-m^2\int u\,\partial_tu$이다. $I$의 점 $t$마다, 그 점을 품고 $I$에서 열린 유계 구간 위에서 $u$와 $\partial_tu$가 한 공 밖에서 $0$인 연속함수이므로, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)에 의해 $\frac{m^2}{2}\int u^2$의 도함수는 $m^2\int u\,\partial_tu$이다(끝 시각에서 $\partial_tu$가 도함수라는 것은 여러 차원의 파동방정식의 (6)이다). 합의 도함수는 $0$이다.

**(2).** $\mathsf{F}f$, $\mathsf{F}g$는 조건 (D)의 두 경우 모두 $(1 + \lVert \xi \rVert)^{-n-3}$, $(1 + \lVert \xi \rVert)^{-n-2}$의 상수배 이하이다([[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (3)과 (4)). [[fourier-method-for-the-wave-equation|파동방정식의 푸리에 변환법]]의 (2)를 $\mu = m^2$으로 쓰면 이 식은 $(\ast)$의 해이고 초깃값이 $f$, $g$이다. $f$와 $g$가 실수값이므로 초깃값의 허수부는 $0$이고, 허수부도 $(\ast)$의 해이므로 (1)의 (ii)에 의해 $0$이다. 유일성도 (1)의 (ii)이다.

**(6).** $k = k_q$, $w(z, t) = \frac{q}{4}(t^2 - \frac{z^2}{c^2})$로 쓴다.

먼저 $k$가 방정식을 만족한다. $\partial_tw = \frac{qt}{2}$, $\partial_zw = -\frac{qz}{2c^2}$이고 베셀 함수의 (1)에 의해 $\mathcal{C}_0' = \mathcal{C}_1$, $\mathcal{C}_0'' = \mathcal{C}_2$, $\mathcal{C}_0(w) = \mathcal{C}_1(w) + w\,\mathcal{C}_2(w)$이므로
$$
\begin{aligned}
&\partial_t\partial_tk - c^2\partial_z\partial_zk \\
&\ = \mathcal{C}_2(w)\bigl((\partial_tw)^2 - c^2(\partial_zw)^2\bigr) \\
&\quad + \mathcal{C}_1(w)\bigl(\partial_t\partial_tw - c^2\partial_z\partial_zw\bigr) \\
&\ = qw\,\mathcal{C}_2(w) + q\,\mathcal{C}_1(w) = qk
\end{aligned}
$$
이다. 따라서 $l = \partial_tk$도 $\partial_t\partial_tl - c^2\partial_z\partial_zl = ql$을 만족한다. $z = \mp ct$이면 $w = 0$이고 $\mathcal{C}_0(0) = \mathcal{C}_1(0) = 1$, $\mathcal{C}_2(0) = \frac{1}{2}$이므로, $(z, t) = (\mp ct, t)$에서
$$
\begin{gathered}
k = 1, \quad \partial_tk = \frac{qt}{2}, \\
\partial_zk = \pm\frac{qt}{2c}, \\
\partial_tl = \frac{q}{2} + \frac{q^2t^2}{8}, \\
\partial_zl = \pm\frac{q^2t^2}{8c}
\end{gathered} \quad (\flat)
$$
이다. 부호는 같은 순서로 읽는다.

다음으로 (적분의 미분) $a : \mathbb{R} \to \mathbb{R}$가 연속이고 $Q : \mathbb{R}^2 \to \mathbb{R}$가 매끄러울 때
$$
\mathcal{J}(x, t) = \int_{x - ct}^{x + ct} a(y)\,Q(x - y, t)\,dy
$$
는 연속미분가능하고, $a_\pm = a(x \pm ct)$, $Q_\pm = Q(\mp ct, t)$로 쓰면
$$
\begin{aligned}
&\partial_x\mathcal{J} = a_+Q_+ - a_-Q_- \\
&\ + \int_{x - ct}^{x + ct} a(y)\,\partial_zQ(x - y, t)\,dy, \\
&\partial_t\mathcal{J} = c\,(a_+Q_+ + a_-Q_-) \\
&\ + \int_{x - ct}^{x + ct} a(y)\,\partial_tQ(x - y, t)\,dy
\end{aligned} \quad (\sharp)
$$
이다. 네 변수의 함수 $\int_\alpha^\beta a(y)Q(x - y, t)\,dy$를 보자. $\beta$와 $\alpha$로 미분한 것은 [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]에 의해 $a(\beta)Q(x - \beta, t)$와 $-a(\alpha)Q(x - \alpha, t)$이고, $x$와 $t$로 미분한 것은 [[leibniz-integral-rule|적분 기호 아래의 미분]]에 의해 적분 안에서 미분한 것이다. $\alpha > \beta$이면 부호를 바꾼 적분에 쓴다. 이 적분들은 $y = \alpha + (\beta - \alpha)s$로 바꾸면 구간 $(0, 1)$ 위의 적분이 되고, 적분 안의 함수는 네 변수가 유계인 곳에서 유계이므로 네 변수의 연속함수이다(열린집합 위의 매개변수 적분의 (1)). 따라서 이 함수는 연속미분가능하고, $\alpha = x - ct$, $\beta = x + ct$를 넣어 [[chain-rule-for-total-derivative|연쇄법칙]]을 쓰면 $(\sharp)$이 나온다.

($g$의 몫) $V(x, t) = \int_{x - ct}^{x + ct} g(y)k(x - y, t)\,dy$로 두고 $g_\pm = g(x \pm ct)$로 쓴다. $(\sharp)$과 $(\flat)$에 의해
$$
\begin{aligned}
\partial_xV &= g_+ - g_- + \int g\,\partial_zk, \\
\partial_tV &= c\,(g_+ + g_-) + \int g\,\partial_tk
\end{aligned}
$$
이다. 적분의 구간은 $x - ct$에서 $x + ct$까지이고 변수는 생략했다. $g$가 연속미분가능하므로 $g_\pm$도 그렇고, $(\sharp)$을 다시 쓰면 $V$는 두 번 연속미분가능하다. $\partial_tg_\pm = \pm c\,g'(x \pm ct)$이므로 $\partial_t(c(g_+ + g_-)) = c^2\partial_x(g_+ - g_-)$이고
$$
\begin{aligned}
&\partial_t\partial_tV - c^2\partial_x\partial_xV \\
&\ = c\,\frac{qt}{2}(g_+ + g_-) - c^2\,\frac{qt}{2c}(g_+ + g_-) \\
&\quad + \int g\,(\partial_t\partial_tk - c^2\partial_z\partial_zk) = qV
\end{aligned}
$$
이다. 또 $V(x, 0) = 0$, $\partial_tV(x, 0) = 2c\,g(x)$이다.

($f$의 몫) $W(x, t) = \int_{x - ct}^{x + ct} f(y)l(x - y, t)\,dy$로 두고 $f_\pm = f(x \pm ct)$로 쓴다. 같은 방법으로
$$
\begin{aligned}
\partial_xW &= \frac{qt}{2}(f_+ - f_-) + \int f\,\partial_zl, \\
\partial_tW &= \frac{cqt}{2}(f_+ + f_-) + \int f\,\partial_tl
\end{aligned}
$$
이고, $W$는 두 번 연속미분가능하며
$$
\begin{aligned}
&\partial_t\partial_tW - c^2\partial_x\partial_xW = \frac{cq}{2}(f_+ + f_-) \\
&\quad + c\Bigl(\frac{q}{2} + \frac{q^2t^2}{8}\Bigr)(f_+ + f_-) \\
&\quad - c^2\,\frac{q^2t^2}{8c}(f_+ + f_-) + qW \\
&= cq\,(f_+ + f_-) + qW
\end{aligned}
$$
이다. $f_\pm$를 미분한 항은 앞에서처럼 지워졌다. $E = \frac{1}{2}(f_+ + f_-)$는 달랑베르 공식의 (1)의 (i)에 의해 초깃값이 $f$, $0$인 파동방정식의 해이다. 그러므로 $u_1 = E + \frac{1}{2c}W$는
$$
\begin{aligned}
&\partial_t\partial_tu_1 - c^2\partial_x\partial_xu_1 \\
&\ = \frac{q}{2}(f_+ + f_-) + \frac{q}{2c}W = qu_1
\end{aligned}
$$
를 만족하고 $W(x, 0) = \partial_tW(x, 0) = 0$이므로 초깃값은 $f$, $0$이다. $(\dagger)$는 $u_1 + \frac{1}{2c}V$이므로 해이고 초깃값은 $f$, $g$이다. 유일성은 전파 속도의 (2)이다. $q = 0$이면 $k = 1$, $l = 0$이다.

**(3).** (6)에서 $q = -m^2$으로 둔 것이다.

**(4).** $x$를 고정하고 $b = |x| + R$, $T = 1 + \frac{2b}{c} + \frac{2}{m}$로 둔다. $t \ge T$라 하자. $|y| \le R$이면 $|x - y| \le b \le \frac{ct}{2}$이므로 적분 구간이 $[-R, R]$을 품고
$$
\begin{aligned}
u(x, t) &= \frac{1}{2c}\int_{-R}^{R} g(y)\operatorname{J}_0(s(y))\,dy, \\
s(y) &= m\sqrt{t^2 - \frac{(x - y)^2}{c^2}}
\end{aligned}
$$
이다. $\frac{\sqrt{3}}{2}mt \le s(y) \le mt$이고 $mt \ge 2$이므로 $s(y) \ge 1$이며
$$
\begin{aligned}
&0 \le mt - s(y) \\
&\ = \frac{m(x - y)^2}{c^2\bigl(t + \sqrt{t^2 - (x - y)^2c^{-2}}\bigr)} \\
&\ \le \frac{mb^2}{c^2t}
\end{aligned}
$$
이다. $\psi(s) = \sqrt{\frac{2}{\pi s}}\cos(s - \frac{\pi}{4})$로 두면 $s \ge \frac{1}{2}mt$에서 $|\psi'(s)| \le 2s^{-1/2} \le C_1t^{-1/2}$이다($s \ge 1$이기 때문이다). [[mean-value-theorem|평균값 정리]]에 의해 $|\psi(s(y)) - \psi(mt)| \le C_2t^{-3/2}$이고, [[bessel-function-asymptotics|베셀 함수의 점근]]의 (1)에 의해 $|\operatorname{J}_0(s(y)) - \psi(s(y))| \le C_3s(y)^{-3/2} \le C_4t^{-3/2}$이다. 상수는 모두 $y$와 $t$에 무관하다. 이것을 적분에 넣으면 차는 $\frac{1}{2c}(C_2 + C_4)t^{-3/2}\int_{-R}^{R} |g|$ 이하이고, 남는 것은 $\frac{G}{2c}\psi(mt)$이다.

**(5).** [[method-of-descent|내려오는 방법]]의 (3)의 (i)에서 $\Omega = \mathbb{R}^n$으로 둔 것이다.
:::

## 예시와 반례

:::example[공간 전체가 함께 떠는 해]
$f = 1$, $g = 0$이면 $x$에 무관한 $u(x, t) = \cos mt$가 $(\ast)$의 해입니다. 줄에서는 (3)의 식이 이것과 같아야 하므로
$$
\begin{aligned}
&1 - \frac{m^2t}{4c}\int_{-ct}^{ct} \\
&\quad \mathcal{C}_1\Bigl(-\frac{m^2}{4}\Bigl(t^2 - \frac{z^2}{c^2}\Bigr)\Bigr)\,dz = \cos mt
\end{aligned}
$$
라는 항등식을 얻습니다. $t$가 작을 때 왼쪽은 $1 - \frac{m^2t}{4c} \cdot 2ct = 1 - \frac{m^2t^2}{2}$쯤이어서 오른쪽과 맞습니다.
:::

:::example[한 번 때린 줄의 가운데]
$m = c = 1$이고 $f = 0$, $g$는 원점 가까이에만 있으며 $G = \int g = 2$라 합시다. 보통의 줄이면 파면이 지나간 뒤 원점의 값은 언제까지나 $\frac{G}{2c} = 1$입니다. 클라인–고르돈 방정식에서는 원점의 값이 $\operatorname{J}_0(t)$에 가깝습니다. $t = 2.4$쯤에서 처음 $0$이 되고, $t = 3.8$쯤에서 가장 낮은 $-0.40$이 되었다가 다시 올라옵니다. $t = 50$에서 (4)의 어림값은 $0.056$이고 $\operatorname{J}_0(50)$의 값도 $0.056$입니다.
:::

:::example[파면의 바로 뒤]
$z$가 $ct$에 가까우면 $k_q(z, t)$는 $\mathcal{C}_0(0) = 1$에 가깝습니다. 파면이 막 도착한 곳에서는 질량이 있는지 없는지를 거의 구별할 수 없고, 파면의 높이도 보통의 줄과 같습니다. 질량의 효과는 시간이 지난 뒤에야 나타납니다.
:::

:::counterexample[모양을 지키며 나아가는 파동은 대개 없다]
$F(x - vt)$가 $n = 1$에서 $(\ast)$의 해라면 $(c^2 - v^2)F'' = m^2F$여야 합니다. $|v| < c$이면 $F$는 지수함수의 합이어서 영함수가 아닌 한 유계가 아니고, $|v| = c$이면 $F = 0$입니다. $|v| > c$이면 $F$는 코사인과 사인의 합입니다. 그러므로 어떤 구간 밖에서 $0$인 모양은 영함수 말고는 그대로 나아갈 수 없습니다. 파동방정식에서는 아무 모양이나 속력 $c$로 나아갔습니다.
:::

:::counterexample[$\frac12 u^2$의 항을 빼면 원뿔 안의 에너지가 늘어날 수 있다]
$u(x, t) = \cos mt$에서 $e_u = \frac{m^2}{2}\sin^2mt$입니다. $n = 1$에서 $t_0$을 크게 잡으면 구간의 길이 $2c(t_0 - t)$는 천천히 줄고 $e_u$는 $t = 0$에서 $0$이므로, $e_u$만의 적분은 처음에 늘어납니다. (1)의 (i)에 $\frac{m^2}{2}u^2$이 꼭 있어야 하는 까닭입니다.
:::

## 확인 질문

:::check[초깃값 $f$, $g$가 $[-R, R]$ 밖에서 $0$인 줄의 해는 $|x| < ct - R$인 곳에서 어떻게 적힙니까?]
$f(x \pm ct) = 0$이고 적분 구간이 $[-R, R]$을 품으므로 $\frac{1}{2c}\int_{-R}^{R} (g\,k_q + f\,\partial_tk_q)\,dy$입니다. $m = 0$이면 $k_q = 1$, $\partial_tk_q = 0$이어서 상수가 됩니다. $m > 0$이면 $x$와 $t$에 따라 달라지는 값입니다.
:::

:::check[(5)를 $n = 1$, $v(x, t) = \cos mt$에 쓰면 무엇을 얻습니까?]
평면의 파동방정식의 해 $\cos\frac{my}{c}\cos mt$입니다. $y$ 방향의 정상파입니다. 줄 전체가 함께 떠는 것은 평면에서는 $y$ 방향으로 서 있는 물결입니다.
:::
