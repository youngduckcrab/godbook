---
written_by: Claude
status: reviewed
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Exercise 6.1, p. 102 — 문제 '독립인 두 기하분포의 차'와 발상이 겹친다(성공 확률이 0 으로 갈 때 기하분포를 줄여 지수분포로 분포수렴함을 본다)"
added: 2027-01-02
---

:::exercise[가장 작은 값을 늘여 보기]
$F$가 분포함수이고 $F(0) = 0$이며, 실수 $c > 0$이 있어 $x$가 양수로서 $0$으로 갈 때 $F(x)/x$가 $c$로 수렴한다고 하자. 자연수 $n$마다 어떤 확률공간 위에 분포함수가 모두 $F$인 독립인 확률변수 $X_{n,1}, \dots, X_{n,n}$이 주어졌다고 하고 $m_n = \min_{1 \le k \le n} X_{n,k}$로 둔다.

1. $(n\,m_n)$이 다음 분포함수 $G$로 분포수렴함을 보여라: $x < 0$이면 $G(x) = 0$, $x \ge 0$이면 $G(x) = 1 - \exp(-cx)$.
2. $F(x) = 2\Phi(x) - 1$($x \ge 0$), $F(x) = 0$($x < 0$)이면 $c$는 얼마인가? 이것은 표준정규분포를 갖는 확률변수의 절댓값의 분포함수이다.
:::

:::solution
**1.** $G$는 분포함수의 세 조건을 만족하고 연속이다. 그러므로 모든 실수 $x$에서 $P_n(n\,m_n \le x)$가 $G(x)$로 수렴함을 보이면 된다. $F(0) = 0$이므로 $X_{n,k} \le 0$일 확률은 $0$이고, $x \le 0$이면 $P_n(n\,m_n \le x) = 0 = G(x)$이다.

$x > 0$이라 하자. 독립이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)에 의해
$$
\begin{aligned}
&P_n(n\,m_n > x) \\
&\quad = P_n\bigl(\text{모든 } k \text{에서 } X_{n,k} > \tfrac{x}{n}\bigr) \\
&\quad = \bigl(1 - F(\tfrac{x}{n})\bigr)^n
\end{aligned}
$$
이다. $u_n = F(x/n)$이라 하면 $n u_n = x \cdot \dfrac{F(x/n)}{x/n}$은 $cx$로 수렴하고 $u_n$은 $0$으로 수렴한다. 가정에 의해 큰 $n$에서 $0 < u_n < 1$이고, $\ln$의 $1$에서의 미분계수가 $1$이므로 $\dfrac{\ln(1 - u_n)}{u_n}$은 $-1$로 수렴한다. 따라서
$$
n\ln(1 - u_n) = n u_n \cdot \frac{\ln(1 - u_n)}{u_n}
$$
은 $-cx$로 수렴하고, $P_n(n\,m_n > x)$는 $\exp(-cx)$로 수렴한다.

**2.** $\Phi$의 도함수는 $\varphi(x) = \frac{1}{\sqrt{2\pi}}\exp(-x^2/2)$이고 $\Phi(0) = \frac{1}{2}$이다. 따라서 $x > 0$에서
$$
\frac{F(x)}{x} = 2 \cdot \frac{\Phi(x) - \Phi(0)}{x}
$$
는 $2\varphi(0) = \sqrt{2/\pi}$로 수렴한다. 곧 $c = \sqrt{2/\pi} \approx 0.80$이다.
:::

:::exercise[둘째 적률이 고르게 막혀 있을 때의 기댓값]
자연수 $n$마다 확률변수 $X_n$이 주어져 있고(확률공간은 $n$마다 달라도 된다) $X$는 어떤 확률공간 위의 확률변수이며, $(X_n)$이 $X$로 분포수렴한다고 하자. 실수 $C$가 있어 모든 $n$에서 $\mathbb{E}_n(X_n^2) \le C$라 하자.

1. $\mathbb{E}(X^2) \le C$임을 보여라.
2. $\mathbb{E}_n(X_n)$이 $\mathbb{E}(X)$로 수렴함을 보여라.
3. $\mathbb{E}_n(X_n^2)$은 $\mathbb{E}(X^2)$으로 수렴하지 않을 수 있음을 예로 보여라.
:::

:::solution
[[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]의 (5)의 (i)과 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 (2)에 의해, 유계 연속함수 $f$마다 $\mathbb{E}_n(f(X_n))$은 $\mathbb{E}(f(X))$로 수렴한다.

**1.** $K$가 자연수이면 $f(x) = \min\{x^2, K\}$는 유계 연속함수이고 $\mathbb{E}_n(f(X_n)) \le C$이므로 $\mathbb{E}(\min\{X^2, K\}) \le C$이다. $K$를 키우면 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $\mathbb{E}(X^2) \le C$이다.

**2.** 분산이 있으므로 $X_n$과 $X$는 적분가능하다([[probability-space|확률공간과 확률변수]]의 (5)의 (i)). $K > 0$에서 $f_K(x) = \max\{-K, \min\{x, K\}\}$라 하자. 이것은 유계 연속함수이다. $|x| \le K$이면 $x - f_K(x) = 0$이고 $|x| > K$이면 $|x - f_K(x)| \le |x| \le x^2/K$이므로 모든 $x$에서 $|x - f_K(x)| \le x^2/K$이다. 따라서
$$
\begin{aligned}
&|\mathbb{E}_n(X_n) - \mathbb{E}(X)| \\
&\quad \le \frac{2C}{K} \\
&\qquad + |\mathbb{E}_n(f_K(X_n)) - \mathbb{E}(f_K(X))|
\end{aligned}
$$
이다. $\varepsilon > 0$이 주어지면 $2C/K < \varepsilon/2$인 $K$를 먼저 잡는다. 이 $K$에서 둘째 항은 $0$으로 수렴하므로 어떤 번호부터 $\varepsilon/2$보다 작다.

**3.** $X_n$이 $\sqrt{n}$과 $-\sqrt{n}$을 확률 $\frac{1}{2n}$씩, $0$을 확률 $1 - \frac{1}{n}$로 갖는다고 하자. 세 점 위의 확률공간에서 만들 수 있다. $\mathbb{E}_n(X_n^2) = n \cdot \frac{1}{n} = 1$이다. $x < 0$이면 $P_n(X_n \le x) \le \frac{1}{2n}$이고 $x \ge 0$이면 $P_n(X_n \le x) \ge 1 - \frac{1}{2n}$이므로 $(X_n)$은 상수 $0$으로 분포수렴한다. 그러나 $1$은 $\mathbb{E}(0^2) = 0$으로 수렴하지 않는다.
:::

:::exercise[독립인 두 기하분포의 차]
$(p_n)$이 $0 < p_n < 1$이고 $0$으로 수렴하는 수열이라 하자. 자연수 $n$마다 어떤 확률공간 위에 독립인 확률변수 $N_n$, $N_n'$이 주어졌고, 모든 자연수 $k$에서 두 확률변수가 값 $k$를 가질 확률이 모두 $p_n(1 - p_n)^{k-1}$이라 하자. $D_n = p_n(N_n - N_n')$으로 둔다.

1. $D_n$의 특성함수가
   $$
   \frac{p_n^2}{p_n^2 + 2(1 - p_n)(1 - \cos(p_n t))}
   $$
   임을 보이고, $n$을 키울 때의 극한을 구하라.
2. $x \le 0$이면 $H(x) = \frac{1}{2}\exp(x)$, $x \ge 0$이면 $H(x) = 1 - \frac{1}{2}\exp(-x)$로 정한 분포함수 $H$의 특성함수를 구하고, $(D_n)$이 $H$로 분포수렴함을 보여라.
3. 모든 실수 $x$에서 다음 등식을 보여라.
   $$
   \int_{-\infty}^{\infty} \frac{\cos(tx)}{1 + t^2}\,dt = \pi\exp(-|x|)
   $$
:::

:::solution
**1.** $p = p_n$, $q = 1 - p$로 쓰고 실수 $s$를 잡자. 자연수 $m$에서 $N_n \le m$인 부분의 기댓값은 유한 합이고, 나머지의 절댓값은 $P_n(N_n > m) = q^m$ 이하이다. $|q\exp(is)| = q < 1$이므로 $m$을 키우면
$$
\begin{aligned}
\varphi_{N_n}(s) &= \sum_{k=1}^{\infty} p\,q^{k-1}\exp(iks) \\
&= \frac{p\exp(is)}{1 - q\exp(is)} \\
&= \frac{p}{\exp(-is) - q}
\end{aligned}
$$
이다. $N_n'$의 특성함수도 이것과 같다. [[characteristic-function-of-a-distribution|분포의 특성함수]]의 (3)의 (iii), (iv)와 (i)에 의해 $s = pt$에서
$$
\begin{aligned}
\varphi_{D_n}(t) &= \varphi_{N_n}(s)\,\varphi_{N_n}(-s) \\
&= |\varphi_{N_n}(s)|^2 \\
&= \frac{p^2}{|\exp(-is) - q|^2}
\end{aligned}
$$
이다. 분모는 $1 + q^2 - 2q\cos s = (1 - q)^2 + 2q(1 - \cos s)$이므로 주어진 식이 나온다.

$t = 0$이면 값은 늘 $1$이다. $t \ne 0$이면 분자와 분모를 $p_n^2$으로 나눈다. $\dfrac{1 - \cos(p_n t)}{p_n^2}$은 $\dfrac{t^2}{2}$으로 수렴하므로 모든 $t$에서 극한은
$$
\psi(t) = \frac{1}{1 + t^2}
$$
이다.

**2.** $H$는 연속미분가능하고 $H'(x) = \frac{1}{2}\exp(-|x|)$이다. 먼저 유계 연속함수 $f$에서 $I_H(f) = \int_{-\infty}^{\infty} f(x)H'(x)\,dx$임을 보인다. $|f| \le M$이고 $b > 0$, $\varepsilon > 0$이라 하자. [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]의 (2)의 (iii)에 의해 $[-b, b]$의 간격이 충분히 작은 격자 $-b = s_0 < \dots < s_r = b$에서 그 항목의 (2)의 (ii)를 쓸 수 있다. $H(s_i) - H(s_{i-1}) = \int_{s_{i-1}}^{s_i} H'(x)\,dx$이므로
$$
\begin{aligned}
&\Bigl|\sum_{i=1}^{r} f(s_i)\bigl(H(s_i) - H(s_{i-1})\bigr) \\
&\qquad - \int_{-b}^{b} f(x)H'(x)\,dx\Bigr| \le \varepsilon
\end{aligned}
$$
이다. 따라서 $I_H(f)$와 $\int_{-b}^{b} fH'$의 차는 $2\varepsilon + M(H(-b) + 1 - H(b)) = 2\varepsilon + M\exp(-b)$ 이하이다. $\varepsilon$은 아무 양수나 되므로 차는 $M\exp(-b)$ 이하이고, $b$를 키우면 주장이 나온다.

$H'$이 짝함수이고 $\sin$이 홀함수이므로
$$
\begin{aligned}
\varphi_H(t) &= \int_{-\infty}^{\infty} \exp(itx)H'(x)\,dx \\
&= \int_0^{\infty} \exp(-x)\cos(tx)\,dx
\end{aligned}
$$
이다. $\dfrac{\exp(-x)\,(t\sin(tx) - \cos(tx))}{1 + t^2}$을 미분하면 $\exp(-x)\cos(tx)$이므로 이 적분은 $\dfrac{1}{1 + t^2}$이다. 곧 $\varphi_H = \psi$이다. [[levy-continuity-theorem|레비의 연속성 정리]]의 (3)에 의해 $(D_n)$은 $H$로 분포수렴한다.

**3.** $\varphi_H$의 이상적분은 절대수렴한다. [[inversion-formula-for-characteristic-functions|특성함수의 반전 공식과 유일성]]의 (4)에 의해 모든 $x$에서
$$
\begin{aligned}
&\frac{1}{2}\exp(-|x|) = H'(x) \\
&\quad = \frac{1}{2\pi}\int_{-\infty}^{\infty} \frac{\exp(-itx)}{1 + t^2}\,dt
\end{aligned}
$$
이다. 양변의 실수부를 견주고 $2\pi$를 곱하면 주어진 등식이다.
:::

:::exercise[무게가 k인 부호와 무게가 2의 거듭제곱인 부호]
자연수 $n$마다 확률공간 $\{-1, 1\}^n$의 모든 점에 확률 $2^{-n}$을 주고, 그 점의 $k$번째 좌표를 $\xi_k$라 하자. 그러면 $\xi_1, \dots, \xi_n$은 독립이고 각각 $1$과 $-1$을 확률 $1/2$씩으로 갖는다.

1. $s_n^2 = \sum_{k=1}^{n} k^2$($s_n > 0$)이라 할 때 $W_n = \dfrac{1}{s_n}\displaystyle\sum_{k=1}^{n} k\,\xi_k$가 $\Phi$로 분포수렴함을 보여라.
2. $t_n^2 = \sum_{k=1}^{n} 4^k$($t_n > 0$)이라 할 때 $V_n = \dfrac{1}{t_n}\displaystyle\sum_{k=1}^{n} 2^k\xi_k$의 특성함수를 구하고, $(V_n)$이 어떤 분포함수로 분포수렴하는지 밝혀라.
3. 2의 배열 $(2^k\xi_k/t_n)$이 린데베르그 조건을 만족하지 않음을 보여라.
:::

:::solution
두 경우 모두 [[lindeberg-feller-theorem|린데베르그–펠러 정리]]의 (4)의 (i)에 의해 나눈 배열은 표준화된 삼각배열이다.

**1.** $s_n^2 = \dfrac{n(n+1)(2n+1)}{6} \ge \dfrac{n^3}{3}$이고 $|k\,\xi_k| \le n$이다. $\varepsilon > 0$이라 하자. $n > 3/\varepsilon^2$이면 $\varepsilon^2s_n^2 \ge \varepsilon^2n^3/3 > n^2$이므로 $\{|k\,\xi_k| > \varepsilon s_n\}$은 모든 $k \le n$에서 공집합이고 $L_n(\varepsilon) = 0$이다. 린데베르그 조건이 성립하므로 같은 정리의 (4)의 (i)에 의해 $(W_n)$은 $\Phi$로 분포수렴한다.

**2.** 실수 $a$에서 $a\,\xi_k$의 특성함수는 $\cos(at)$이므로 [[characteristic-function-of-a-distribution|분포의 특성함수]]의 (3)의 (iv)에 의해
$$
\varphi_{V_n}(t) = \prod_{k=1}^{n} \cos(2^ku), \quad u = \frac{t}{t_n}
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)의 $\sin(2x) = 2\sin x\cos x$를 $x = 2u, 4u, \dots, 2^nu$에 차례로 쓰면
$$
\sin(2^{n+1}u) = 2^n\sin(2u)\prod_{k=1}^{n} \cos(2^ku)
$$
이다.

$t \ne 0$을 고정하자. $t_n^2 = \dfrac{4^{n+1} - 4}{3}$이므로 $\dfrac{2^{n+1}}{t_n}$은 $\sqrt{3}$으로 수렴하고 $u$는 $0$으로 수렴한다. 그래서 큰 $n$에서 $\sin(2u) \ne 0$이고
$$
\varphi_{V_n}(t) = \frac{\sin(2^{n+1}u)}{2^{n+1}u} \cdot \frac{2u}{\sin(2u)}
$$
이다. $2^{n+1}u = \dfrac{2^{n+1}}{t_n}\,t$는 $\sqrt{3}\,t$로 수렴하고 둘째 인수는 $1$로 수렴하므로, $\varphi_{V_n}(t)$는 $\dfrac{\sin(\sqrt{3}\,t)}{\sqrt{3}\,t}$로 수렴한다. $t = 0$에서는 값이 늘 $1$이다.

이제 $G$를 $x \le -\sqrt{3}$에서 $0$, $-\sqrt{3} \le x \le \sqrt{3}$에서 $\dfrac{x + \sqrt{3}}{2\sqrt{3}}$, $x \ge \sqrt{3}$에서 $1$인 분포함수라 하자. [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]의 (2)의 (ii)를 $[-\sqrt{3}, \sqrt{3}]$을 $r$등분한 격자에 쓰면 $G(-\sqrt{3}) + 1 - G(\sqrt{3}) = 0$이고 합은 $\frac{1}{r}\sum_{i=1}^{r} f(s_i)$이다. $r$을 키우면 유계 연속함수 $f$에서 $I_G(f) = \dfrac{1}{2\sqrt{3}}\displaystyle\int_{-\sqrt{3}}^{\sqrt{3}} f(x)\,dx$이고, $t \ne 0$에서
$$
\begin{aligned}
\varphi_G(t) &= \frac{1}{2\sqrt{3}}\int_{-\sqrt{3}}^{\sqrt{3}} \cos(tx)\,dx \\
&= \frac{\sin(\sqrt{3}\,t)}{\sqrt{3}\,t}
\end{aligned}
$$
이다. $\varphi_G(0) = 1$이므로 [[levy-continuity-theorem|레비의 연속성 정리]]의 (3)에 의해 $(V_n)$은 $G$로 분포수렴한다. 곧 극한은 정규분포가 아니라 $[-\sqrt{3}, \sqrt{3}]$에 고르게 놓인 무게의 분포이다.

**3.** $G(2) = 1 \ne \Phi(2)$이므로 $G \ne \Phi$이고, 약한 수렴의 극한은 하나이므로([[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 (1)의 (i)) $(V_n)$은 $\Phi$로 분포수렴하지 않는다. 린데베르그–펠러 정리의 (3)에 의해 린데베르그 조건은 성립하지 않는다. 가장 큰 분산의 몫 $m_n = \dfrac{4^n}{t_n^2}$이 $\dfrac{3}{4}$으로 수렴해 마지막 항 하나가 합의 대부분을 정한다는 것에서도 같은 결론이 나온다((1)의 (i)).
:::

:::exercise[드물지만 커질 수 있는 항의 급수]
$a$가 실수이고 $b \ge 0$이라 하자. 독립인 확률변수열 $(X_n)$이 주어져 모든 $n$에서
$$
\begin{aligned}
&P(X_n = n^a) = P(X_n = -n^a) \\
&\quad = \frac{1}{2n^b}, \\
&P(X_n = 0) = 1 - \frac{1}{n^b}
\end{aligned}
$$
이라 하자. $(X_n)$의 급수가 거의 확실히 수렴하는 $(a, b)$를 모두 구하라. 나머지 $(a, b)$에서는 어떻게 되는가?
:::

:::solution
답은 "$b > 1$이거나 $b - 2a > 1$"이고, 나머지에서는 급수가 거의 확실히 발산한다. [[three-series-theorem|콜모고로프의 세 급수 정리]]를 $c = 1$에서 쓴다. $X_n$과 $-X_n$이 같은 분포를 가지므로 잘라 낸 항의 기댓값은 모두 $0$이고 (나)는 늘 성립한다.

*$a > 0$일 때.* $n \ge 2$이면 $n^a > 1$이므로 $Y_n^{(1)}$은 거의 확실히 $0$이고 (다)가 성립한다. $n \ge 2$에서 $P(|X_n| > 1) = n^{-b}$이므로 (가)는 정확히 $b > 1$일 때 성립한다. 한편 $b - 2a > 1$이면 $b > 1 + 2a > 1$이므로 이 경우의 조건 $b > 1$은 "$b > 1$이거나 $b - 2a > 1$"과 같은 말이다.

*$a \le 0$일 때.* $n^a \le 1$이므로 거의 확실히 모든 $n$에서 $|X_n| \le 1$이고 $\mathbb{E}(X_n) = 0$이다. 같은 정리의 (3)에 의해 급수가 거의 확실히 수렴하는 것은 정확히
$$
\sum_{n=1}^{\infty} \operatorname{Var}(X_n) = \sum_{n=1}^{\infty} n^{2a - b} < \infty
$$
일 때, 곧 [[p-series|p-급수]]의 (1)에 의해 $b - 2a > 1$일 때이다. $a \le 0$이면 $b - 2a \ge b$이므로, $b > 1$이면 $b - 2a > 1$이다. 따라서 이 조건도 "$b > 1$이거나 $b - 2a > 1$"과 같은 말이다.

나머지에서는 거의 확실히 수렴하지 않으므로 같은 정리의 (2)에 의해 거의 확실히 발산한다.

두 조건의 뜻은 다르다. $b > 1$이면 $0$이 아닌 항이 거의 확실히 유한 개뿐이어서 $a$가 아무리 커도 수렴한다. $b \le 1$이면 $0$이 아닌 항이 거의 확실히 끝없이 많고, $n^a$이 충분히 빨리 줄어 분산의 합이 유한해야 한다.
:::

:::exercise[분포만 수렴해도 되는 독립인 합]
$(X_n)$이 독립인 확률변수열이고 $S_n = X_1 + \dots + X_n$이라 하자. $(S_n)$이 어떤 분포함수 $F$로 분포수렴하면 $(X_n)$의 급수가 거의 확실히 수렴함을 다음 차례로 보여라.

1. $D$가 확률변수이면 모든 실수 $t$에서
   $$
   \begin{aligned}
   &1 - \operatorname{Re}\varphi_D(2t) \\
   &\quad \le 4\bigl(1 - \operatorname{Re}\varphi_D(t)\bigr), \\
   &|1 - \varphi_D(t)|^2 \\
   &\quad \le 2\bigl(1 - \operatorname{Re}\varphi_D(t)\bigr)
   \end{aligned}
   $$
   이다.
2. 모든 $\lambda > 0$과 $\varepsilon > 0$에 대하여 자연수 $M$이 있어, $n \ge m \ge M$이면 $P(|S_n - S_m| \ge \lambda) \le \varepsilon$이다.
3. $(S_n)$은 거의 확실히 수렴한다.

또 독립이라는 가정을 빼면 결론이 성립하지 않는 예를 들어라.
:::

:::solution
**1.** $1 - \cos(2y) = 2(\sin y)^2 = 2(1 - \cos y)(1 + \cos y) \le 4(1 - \cos y)$에 $y = tD$를 넣고 기댓값을 잡으면 첫 부등식이다. $w = \varphi_D(t)$로 쓰면 $|w| \le 1$이므로([[characteristic-function-of-a-distribution|분포의 특성함수]]의 (3)의 (i))
$$
\begin{aligned}
|1 - w|^2 &= 1 - 2\operatorname{Re} w + |w|^2 \\
&\le 2(1 - \operatorname{Re} w)
\end{aligned}
$$
이다.

**2.** 어떤 $\lambda$, $\varepsilon$에서 그런 $M$이 없다고 하자. 그러면 자연수 $j$마다 $n \ge m \ge j$이고 $P(|S_n - S_m| \ge \lambda) > \varepsilon$인 쌍 $(m, n)$이 있다. 그 가운데 $n$이 가장 작은 것, 그런 것 가운데 $m$이 가장 작은 것을 $(m_j, n_j)$라 하고 $D_j = S_{n_j} - S_{m_j}$로 두자.

$S_{m_j}$와 $D_j$는 겹치지 않는 번호의 항의 합이므로 독립이고([[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (iii)), 모든 $t$에서
$$
\varphi_{S_{n_j}}(t) = \varphi_{S_{m_j}}(t)\,\varphi_{D_j}(t)
$$
이다. [[levy-continuity-theorem|레비의 연속성 정리]]의 (1)에 의해 $\varphi_{S_n}(t)$는 $\varphi_F(t)$로 수렴한다. $\varphi_F$는 연속이고 $\varphi_F(0) = 1$이므로 $r > 0$이 있어 $|t| \le r$이면 $\varphi_F(t) \ne 0$이다. $m_j \ge j$이고 $n_j \ge j$이므로 $|t| \le r$이면 $\varphi_{D_j}(t)$는 $\varphi_F(t)/\varphi_F(t) = 1$로 수렴한다.

$|t| \le r$인 곳의 수렴은 모든 $t$로 넓어진다. $0 \le 1 - \operatorname{Re}\varphi_{D_j}(2t) \le 4(1 - \operatorname{Re}\varphi_{D_j}(t))$이므로 $1 - \operatorname{Re}\varphi_{D_j}$가 $|t| \le 2^kr$에서 $0$으로 수렴하면 $|t| \le 2^{k+1}r$에서도 그렇다. 귀납법으로 모든 $t$에서 $0$으로 수렴하고, 1의 둘째 부등식에 의해 모든 $t$에서 $\varphi_{D_j}(t)$는 $1$로 수렴한다. $1$은 상수 $0$의 특성함수이므로 레비의 연속성 정리의 (3)에 의해 $(D_j)$는 $0$으로 분포수렴하고, [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 (5)의 (ii)에 의해 $0$으로 확률수렴한다. 그런데 모든 $j$에서 $P(|D_j| \ge \lambda) > \varepsilon$이므로 모순이다.

**3.** $\lambda > 0$, $\varepsilon > 0$이라 하고 2의 $M$을 잡자. [[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (2)를 $X_{M+1}, X_{M+2}, \dots$에 쓰면 모든 자연수 $N$에서
$$
\begin{aligned}
&P\Bigl(\max_{1 \le k \le N} |S_{M+k} - S_M| \ge 3\lambda\Bigr) \\
&\quad \le 3\max_{1 \le k \le N} P(|S_{M+k} - S_M| \ge \lambda) \\
&\quad \le 3\varepsilon
\end{aligned}
$$
이다. 왼쪽의 사건은 $N$에 대하여 증가하므로, 어떤 $k$에서 $|S_{M+k} - S_M| \ge 3\lambda$일 확률도 $3\varepsilon$ 이하이다. 이 사건 밖에서는 $m, n > M$이면 $|S_n - S_m| < 6\lambda$이다.

$B_\lambda$를 "모든 자연수 $j$에 대하여 $|S_n - S_m| \ge 6\lambda$인 $m, n > j$가 있다"인 사건이라 하면 모든 $\varepsilon > 0$에서 $P(B_\lambda) \le 3\varepsilon$이므로 $P(B_\lambda) = 0$이다. $\lambda = 1, \frac{1}{2}, \frac{1}{3}, \dots$에서 $B_\lambda$의 합집합의 확률도 $0$이고, 그 밖의 점에서 $(S_n(\omega))$는 코시 수열이므로 수렴한다([[cauchy-iff-convergent|코시 수열은 수렴한다]]).

**독립이 아닌 예.** $P(\xi = 1) = P(\xi = -1) = \frac{1}{2}$인 확률변수 $\xi$ 하나로 $X_1 = \xi$, $n \ge 2$에서 $X_n = 2(-1)^{n-1}\xi$라 하자. 그러면 $S_n = (-1)^{n-1}\xi$이고 모든 $S_n$은 $\xi$와 같은 분포를 가지므로 분포수렴한다. 그러나 거의 확실히 $S_n$은 $1$과 $-1$을 번갈아 가지므로 수렴하지 않는다.
:::
