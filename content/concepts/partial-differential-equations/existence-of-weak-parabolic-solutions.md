---
title: 약해의 존재와 에너지 어림
title_en: Existence of Weak Parabolic Solutions and Energy Estimates
aliases: [포물형 문제의 약해의 존재, 포물형 문제의 에너지 등식, 포물형 평활 효과의 어림, existence of weak solutions of parabolic problems, parabolic energy estimates]
kind: theorem
field: partial-differential-equations
msc: ["35K90", "35B45", "35K20"]
level: grad
summary: "초깃값이 V의 폐포에 있고 열원이 시각의 연속함수이면 포물형 문제의 약해가 정확히 하나 있고 고유벡터의 급수로 적힌다. 에너지 등식, 첫 고윳값으로 줄어드는 비율, 초깃값이 거칠어도 바로 V에 들어간다는 것을 재는 어림을 함께 증명한다."
requires: [weak-solution-of-a-parabolic-problem, hilbert-space-valued-functions-of-time, eigenvalues-of-a-compactly-embedded-form, hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, integral-of-a-banach-valued-function, uniform-convergence-and-integral, improper-integral-of-nonnegative-function, normed-space-examples, cauchy-schwarz-inequality, dirichlet-eigenvalues-of-a-bounded-open-set]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "Theorem 11.3 (p.99)과 증명 (pp.99–101)"
    checked: original
    note: "출처는 시각에 따라 변하고 대칭이 아니어도 되는 형식에서 바나흐–네차스–바부슈카 정리로 존재와 유일성을 얻고, 해와 그 약한 도함수의 제곱적분 노름을 자료로 누른다. 이 항목은 대칭이고 시각에 상관없는 형식에서 고유벡터로 펼쳐 해를 식으로 적는다. 증명의 길이 다르고, (2)–(5)의 진술과 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.4 The finite Fourier transform, 식 (374)–(376) (pp.149–150)"
    checked: original
    note: "출처는 고유함수로 펼친 계수의 상미분방정식을 적분인자로 풀어 (376)을 얻는다. (1)의 식은 경계값이 0 일 때의 그 식을 형식의 고유벡터에서 적은 것이다. 예시 '열원이 일정할 때'의 계수는 출처의 식 (353) (p.145)과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$, $H$, $a$, $H_0$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$와 계수 $f_k$, $F_k(t)$, 약해는 [[weak-solution-of-a-parabolic-problem|포물형 문제의 약해]]의 것이고, $C([0, T]; H)$는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다. $T > 0$, $f \in H_0$, $F \in C([0, T]; H)$라 하자. 다음이 성립한다.

1. (존재) 포물형 문제 $u' + Au = F$, $u(0) = f$의 약해 $u$가 정확히 하나 있다. 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &u(t) = \sum_{k \in I}\Bigl(e^{-\lambda_kt}f_k \\
   &\quad + \int_0^t e^{-\lambda_k(t - s)}F_k(s)\,ds\Bigr)e_k
   \end{aligned}
   $$
   이고, $u$를 $(0, T]$에서 $V$로 가는 함수로 보아도 연속이다.
2. (에너지 등식) 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + 2\int_0^t a(u(s), u(s))\,ds \\
   &\quad = \lVert f \rVert^2 + 2\int_0^t \langle F(s), u(s) \rangle\,ds
   \end{aligned}
   $$
   이다. 왼쪽의 적분은 $0$에서의 [[improper-integral-of-nonnegative-function|이상적분]]이고 수렴한다.
3. (줄어드는 비율과 안정성) 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert \le e^{-\lambda_1t}\lVert f \rVert \\
   &\quad + \int_0^t e^{-\lambda_1(t - s)}\lVert F(s) \rVert\,ds
   \end{aligned}
   $$
   이다. $u$와 $\widetilde{u}$가 각각 자료 $(f, F)$와 $(\widetilde{f}, \widetilde{F})$의 약해이면 $u - \widetilde{u}$는 자료 $(f - \widetilde{f}, F - \widetilde{F})$의 약해이고, 따라서 같은 어림을 만족한다.
4. (곧바로 $V$에 든다) $0 < t \le T$이면
   $$
   \begin{aligned}
   &a(u(t), u(t))^{1/2} \\
   &\quad \le \frac{1}{\sqrt{2et}}\lVert f \rVert \\
   &\qquad + \Bigl(\frac{1}{2}\int_0^t \lVert F(s) \rVert^2\,ds\Bigr)^{1/2}
   \end{aligned}
   $$
   이다.
5. (초깃값이 $V$에 있을 때) $f \in V$이면 $u$는 $[0, T]$에서 $V$로 가는 연속함수이고, 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &a(u(t), u(t))^{1/2} \\
   &\quad \le a(f, f)^{1/2} \\
   &\qquad + \Bigl(\frac{1}{2}\int_0^t \lVert F(s) \rVert^2\,ds\Bigr)^{1/2}
   \end{aligned}
   $$
   이다.
:::

:::english
$V$, $H$, $a$, $H_0$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$, the coefficients $f_k$, $F_k(t)$ and weak solutions are as in the entry on weak solutions of a parabolic problem, and $C([0, T]; H)$ is as in the entry on Hilbert-space-valued functions of time. Let $T > 0$, $f \in H_0$ and $F \in C([0, T]; H)$. The following hold.

1. (Existence) The parabolic problem $u' + Au = F$, $u(0) = f$ has exactly one weak solution $u$. For all $t \in [0, T]$
   $$
   \begin{aligned}
   &u(t) = \sum_{k \in I}\Bigl(e^{-\lambda_kt}f_k \\
   &\quad + \int_0^t e^{-\lambda_k(t - s)}F_k(s)\,ds\Bigr)e_k ,
   \end{aligned}
   $$
   and $u$ is continuous also as a function from $(0, T]$ to $V$.
2. (Energy identity) For all $t \in [0, T]$
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + 2\int_0^t a(u(s), u(s))\,ds \\
   &\quad = \lVert f \rVert^2 + 2\int_0^t \langle F(s), u(s) \rangle\,ds .
   \end{aligned}
   $$
   The integral on the left is improper at $0$ and converges.
3. (Rate of decay and stability) For all $t \in [0, T]$
   $$
   \begin{aligned}
   &\lVert u(t) \rVert \le e^{-\lambda_1t}\lVert f \rVert \\
   &\quad + \int_0^t e^{-\lambda_1(t - s)}\lVert F(s) \rVert\,ds .
   \end{aligned}
   $$
   If $u$ and $\widetilde{u}$ are the weak solutions for the data $(f, F)$ and $(\widetilde{f}, \widetilde{F})$, then $u - \widetilde{u}$ is the weak solution for the data $(f - \widetilde{f}, F - \widetilde{F})$, and so it satisfies the same estimate.
4. (Immediately in $V$) For $0 < t \le T$
   $$
   \begin{aligned}
   &a(u(t), u(t))^{1/2} \\
   &\quad \le \frac{1}{\sqrt{2et}}\lVert f \rVert \\
   &\qquad + \Bigl(\frac{1}{2}\int_0^t \lVert F(s) \rVert^2\,ds\Bigr)^{1/2} .
   \end{aligned}
   $$
5. (Initial values in $V$) If $f \in V$, then $u$ is a continuous function from $[0, T]$ to $V$, and for all $t \in [0, T]$
   $$
   \begin{aligned}
   &a(u(t), u(t))^{1/2} \\
   &\quad \le a(f, f)^{1/2} \\
   &\qquad + \Bigl(\frac{1}{2}\int_0^t \lVert F(s) \rVert^2\,ds\Bigr)^{1/2} .
   \end{aligned}
   $$
:::

## 직관

약해이면 계수가 어떤 식이어야 하는지는 이미 정해져 있습니다. 남은 일은 그 식으로 만든 급수가 정말 시각의 연속함수이고 $t > 0$에서 $V$에 드는지 확인하는 것입니다.

두 부분을 나누어 봅니다. 초깃값에서 온 $e^{-\lambda_kt}f_k$는 $t > 0$이면 $\lambda_k$가 클수록 세게 눌립니다. $V$에 들려면 $\lambda_k$를 곱하고도 제곱합이 유한해야 하는데, 지수함수가 그 값을 치르고 남습니다. 대가는 $t$가 $0$에 가까울수록 커지고 그 크기가 (4)의 $\frac{1}{\sqrt{2et}}$입니다. 열원에서 온 적분은 열원이 거칠어도 괜찮습니다. 시각에 대하여 쌓는 동안 $\lambda_k$ 하나를 이깁니다.

에너지 등식은 물리의 수지를 적은 것입니다. $\lVert u(t) \rVert^2$의 변화는 고르지 않은 온도가 퍼지며 사라지는 양 $2a(u, u)$와 열원이 넣는 양 $2\langle F, u \rangle$의 차입니다. 정의의 (다)에 $v = u(t)$를 바로 넣고 싶지만, (다)의 $v$는 시각에 상관없는 벡터이므로 계수마다 계산한 뒤 더합니다.

## 증명

:::idea
계수의 식으로 급수를 만들고, 제곱합의 꼬리가 시각에 대하여 고르게 작다는 것을 보여 연속함수를 얻는다. 약해라는 것은 계수 판정이 준다. 에너지 등식은 $c_k^2$을 미분해 더한다. 어림은 초깃값의 부분과 열원의 부분을 나누어 삼각부등식을 쓴다.
:::

:::hint
$V$에 내적 $a$를 주면 $\lambda_k^{-1/2}e_k$가 정규직교이다. 이 좌표로 본 $u(t)$의 계수는 무엇인가?
:::

:::hint
(4)에서 $\lambda e^{-2\lambda t}$를 $\lambda > 0$에 대하여 가장 크게 하는 값을 구하라.
:::

:::proof
$k \in I$와 $t \in [0, T]$에 대하여
$$
\begin{aligned}
p_k(t) &= e^{-\lambda_kt}f_k, \\
q_k(t) &= \int_0^t e^{-\lambda_k(t - s)}F_k(s)\,ds, \\
c_k(t) &= p_k(t) + q_k(t)
\end{aligned}
$$
로 두자. 이들은 $[0, T]$에서 연속이다. 연속함수의 적분 내적([[normed-space-examples|노름공간의 예]])에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면 $\int_0^t e^{-2\lambda_k(t - s)}ds \le \frac{1}{2\lambda_k}$이므로
$$
\lambda_kq_k(t)^2 \le \frac{1}{2}\int_0^t F_k(s)^2\,ds
$$
이다. 이것을 (적분 어림)이라 하자. 시각의 힐베르트 공간 값 함수의 (3)에 의해 $\sigma_N = \sup_{0 \le t \le T}\sum_{k > N}F_k(t)^2$은 $0$으로 수렴하고, 유한 합을 적분한 뒤 극한을 취하면
$$
\begin{gathered}
\sum_{k > N}\int_0^T F_k^2 \le T\sigma_N, \\
\sum_{k \in I}\int_0^t F_k^2 \le \int_0^t \lVert F \rVert^2
\end{gathered}
$$
이다. 이것을 (열원 어림)이라 하자.

**(1).** $\lambda_k \ge \lambda_1 > 0$이므로 (적분 어림)에 의해 $c_k(t)^2 \le 2f_k^2 + \lambda_1^{-1}\int_0^T F_k^2$이다. $\sum_k f_k^2 < \infty$와 (열원 어림)에 의해 $\sum_{k > N}c_k(t)^2$은 $[0, T]$에서 $0$으로 고르게 수렴한다. 시각의 힐베르트 공간 값 함수의 (5)에 의해 $u(t) = \sum_{k \in I}c_k(t)e_k$는 $[0, T]$에서 $H$로 가는 연속함수이고 값은 $H_0$에 든다. $f \in H_0$이므로 $u(0) = \sum_k f_ke_k = f$이다. $c_k(t) = e^{-\lambda_kt}\bigl(f_k + \int_0^t e^{\lambda_ks}F_k(s)\,ds\bigr)$이므로 $c_k' = -\lambda_kc_k + F_k$이다. 포물형 문제의 약해의 (5)에 의해 $u$는 약해이고, 그 (1)에 의해 하나뿐이다.

$V$에 내적 $a$를 준다. $c\lVert v \rVert_V^2 \le a(v, v)$이고 $a$는 유계이므로 이 내적의 노름과 $\lVert \cdot \rVert_V$는 서로 상수배로 누르고, 연속의 뜻은 같다. [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (3)에 의해 $\lambda_k^{-1/2}e_k$는 이 내적으로 $V$의 정규직교 기저이고, $t > 0$이면 $u(t) = \sum_k \lambda_k^{1/2}c_k(t)\,\lambda_k^{-1/2}e_k$이다. $0 < \tau \le t \le T$이면 $xe^{-2tx} \le \frac{1}{2et}$($x \ge 0$)와 (적분 어림)에 의해
$$
\lambda_kc_k(t)^2 \le \frac{1}{e\tau}f_k^2 + \int_0^T F_k^2
$$
이므로 $\sum_{k > N}\lambda_kc_k(t)^2$은 $[\tau, T]$에서 $0$으로 고르게 수렴한다. 시각의 힐베르트 공간 값 함수의 (5)를 힐베르트 공간 $V$에 쓰면 $u : [\tau, T] \to V$는 연속이다. $\tau$는 아무 양수이므로 $u : (0, T] \to V$도 연속이다.

**(2).** $t = 0$이면 분명하다. $0 < \tau < t$라 하자. $(c_k^2)' = -2\lambda_kc_k^2 + 2F_kc_k$를 $[\tau, t]$에서 적분하면
$$
\begin{aligned}
&c_k(t)^2 + 2\int_\tau^t \lambda_kc_k^2 \\
&\quad = c_k(\tau)^2 + 2\int_\tau^t F_kc_k
\end{aligned}
$$
이다. $[\tau, t]$에서 $\sum_k\lambda_kc_k(s)^2 = a(u(s), u(s))$와 $\sum_k F_k(s)c_k(s) = \langle F(s), u(s) \rangle$는 고르게 수렴한다. 앞의 것은 (1)의 증명에서 보았고, 뒤의 것은 꼬리가 $\bigl(\sum_{k > N}F_k^2\bigr)^{1/2}\bigl(\sum_{k > N}c_k^2\bigr)^{1/2}$ 이하이기 때문이다($u(s) \in H_0$이므로 합은 내적이 맞다). [[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)에 의해 위의 식을 $k$에 대하여 더할 수 있고
$$
\begin{aligned}
&\lVert u(t) \rVert^2 + 2\int_\tau^t a(u, u) \\
&\quad = \lVert u(\tau) \rVert^2 + 2\int_\tau^t \langle F, u \rangle
\end{aligned}
$$
이다. $\tau \to 0$이면 $u(\tau) \to f$이고 $\langle F, u \rangle$은 $[0, t]$에서 연속이므로, $\int_\tau^t a(u, u)$는 수렴하고 (2)를 얻는다.

**(3).** $p(t) = \sum_k p_k(t)e_k$, $q(t) = \sum_k q_k(t)e_k$로 두면 $u = p + q$이다. $\lVert p(t) \rVert^2 = \sum_k e^{-2\lambda_kt}f_k^2 \le e^{-2\lambda_1t}\lVert f \rVert^2$이다. $t > 0$이라 하고 $s \in [0, t]$에서
$$
g(s) = \sum_{k \in I}e^{-\lambda_k(t - s)}F_k(s)e_k
$$
로 두자. $\sum_{k > N}e^{-2\lambda_k(t - s)}F_k(s)^2 \le \sigma_N$이므로 $g$는 시각의 힐베르트 공간 값 함수의 (5)에 의해 연속이고, $\lVert g(s) \rVert \le e^{-\lambda_1(t - s)}\lVert F(s) \rVert$이다. [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 (2)의 (iii)과 (iv)에 의해 $\int_0^t g$는 $H_0$의 벡터이고 $e_k$와의 내적은 $q_k(t)$이다. 곧 $q(t) = \int_0^t g$이고, 같은 항목의 (2)의 (ii)에 의해 $\lVert q(t) \rVert \le \int_0^t e^{-\lambda_1(t - s)}\lVert F(s) \rVert\,ds$이다. 삼각부등식이 첫 주장을 준다. 약해의 조건 (가), (나), (다)는 자료와 $u$에 대하여 함께 선형이므로 $u - \widetilde{u}$는 자료의 차의 약해이다.

**(4).** $v$를 $a(v, v)^{1/2}$으로 보내는 함수는 $V$의 노름이다. $\lambda_kp_k(t)^2 \le \frac{1}{2et}f_k^2$이므로 $p(t) \in V$이고 $a(p(t), p(t)) \le \frac{1}{2et}\lVert f \rVert^2$이다. (적분 어림)과 (열원 어림)에 의해 $q(t) \in V$이고 $a(q(t), q(t)) \le \frac{1}{2}\int_0^t \lVert F \rVert^2$이다. 삼각부등식을 쓰면 된다.

**(5).** $f \in V$이면 $\sum_k\lambda_kf_k^2 = a(f, f) < \infty$이고, $[0, T]$에서
$$
\lambda_kc_k(t)^2 \le 2\lambda_kf_k^2 + \int_0^T F_k^2
$$
이므로 $\sum_{k > N}\lambda_kc_k(t)^2$은 $[0, T]$에서 $0$으로 고르게 수렴한다. (1)에서처럼 $u : [0, T] \to V$는 연속이다. $a(p(t), p(t)) \le a(f, f)$이므로 (4)에서와 같이 어림을 얻는다.
:::

## 예시와 반례

:::example[(4)의 상수는 줄일 수 없다]
$F = 0$이고 $f = e_k$이면 $u(t) = e^{-\lambda_kt}e_k$이고 $a(u(t), u(t)) = \lambda_ke^{-2\lambda_kt}$입니다. $t = \frac{1}{2\lambda_k}$에서 이 값은 $\frac{\lambda_k}{e}$이고, 어림의 제곱 $\frac{1}{2et} = \frac{\lambda_k}{e}$와 같습니다. 그러므로 모든 $f$와 $t$에 통하는 상수로서 $\frac{1}{2e}$는 더 작게 할 수 없습니다.
:::

:::example[열원이 일정할 때]
$F$가 시각에 상관없는 $h \in H$이면 계수는
$$
c_k(t) = e^{-\lambda_kt}f_k + \frac{1 - e^{-\lambda_kt}}{\lambda_k}h_k
$$
입니다. $u_\infty = \sum_k \lambda_k^{-1}h_ke_k$는 모든 $v \in V$에서 $a(v, u_\infty) = \langle v, h \rangle$인 벡터, 곧 정상 문제의 약한 해입니다. 계수에서 $u(t) - u_\infty = \sum_k e^{-\lambda_kt}(f_k - \lambda_k^{-1}h_k)e_k$이므로
$$
\lVert u(t) - u_\infty \rVert \le e^{-\lambda_1t}\lVert f - u_\infty \rVert
$$
입니다. 처음 온도가 무엇이든 온도는 정상 상태로 가고, 빠르기는 $\lambda_1$이 정합니다. $\Omega = (0, 1)$의 디리클레 문제이면 $\lambda_1 = \pi^2$이므로 $t = 0.5$에서 이미 차이가 처음의 $e^{-\pi^2/2} = 0.0072$배 이하입니다.
:::

:::counterexample[V 밖에서 출발하면 0에서 V의 연속함수가 아니다]
(5)에서 $f \in V$를 빼 봅시다. $F = 0$이고 $\Omega = (0, 1)$의 디리클레 문제에서 $f$가 상수함수 $1$이 주는 원소라 합시다. $f_k$는 $k$가 홀수이면 $\frac{2\sqrt{2}}{k\pi}$, 짝수이면 $0$이고 $\lambda_k = k^2\pi^2$이므로
$$
a(u(t), u(t)) = 8\sum_{k\text{ 홀수}}e^{-2k^2\pi^2t}
$$
입니다. $t$가 $0$으로 가면 항마다 $1$로 커지므로 이 값은 한없이 커지고, $u$는 $0$에서 $V$의 연속함수가 아닙니다. $t = 0.001$에서 이 값은 $25.23$이고 (4)가 주는 한계 $\frac{1}{2et}$는 $183.9$입니다.
:::

## 확인 질문

:::check[에너지 등식으로 유일성을 다시 얻기]
(2)만 써서 $f = 0$, $F = 0$인 약해가 $0$뿐이라는 것을 보일 수 있습니까?

---

그렇습니다. $\lVert u(t) \rVert^2 + 2\int_0^t a(u, u) = 0$이고 두 항이 모두 $0$ 이상이므로 $u(t) = 0$입니다.
:::

:::check[초깃값을 세 배로 하면]
$F = 0$일 때 $f$의 약해를 $u$라 하면 $3f$의 약해는 무엇이고, (3)의 어림에서 등호가 성립하는 $f$는 어떤 것입니까?

---

$3u$입니다. $\lVert u(t) \rVert^2 = \sum_k e^{-2\lambda_kt}f_k^2$이므로 $t > 0$에서 등호가 성립하는 것은 $\lambda_k > \lambda_1$인 모든 $k$에서 $f_k = 0$일 때, 곧 $f$가 $\lambda_1$의 고유공간의 원소일 때입니다. $\lambda_1$이 여러 번 나오면 그 고유벡터들의 일차결합이 모두 그렇습니다.
:::
