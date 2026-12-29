---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[√7 − 2 의 궤도]
$x = \sqrt{7} - 2$이고 $G$는 가우스 변환이다.

1. $G(x)$, $G^2(x)$, $G^3(x)$, $G^4(x)$를 구하고, $x$의 연분수의 숫자를 모두 구하여라.
2. 처음 $n$개의 숫자 가운데 $1$의 비율의 극한과, 처음 $n$개의 숫자의 기하평균의 극한을 구하여라.
3. $q_n$을 $x$의 $n$번째 수렴분수의 분모라 할 때 $\dfrac{1}{n} \ln q_n$의 극한을 구하여라.
4. 2와 3의 세 극한을, $0$과 $1$ 사이의 거의 모든 수에서 나오는 값과 견주어라.
:::

:::solution
**1.** $2 < \sqrt{7} < 3$이므로 아래의 바닥이 정해진다. 분모를 유리화하면
$$
\begin{aligned}
\frac{1}{\sqrt{7} - 2} &= \frac{\sqrt{7} + 2}{3} = 1 + \frac{\sqrt{7} - 1}{3}, \\
\frac{3}{\sqrt{7} - 1} &= \frac{\sqrt{7} + 1}{2} = 1 + \frac{\sqrt{7} - 1}{2}, \\
\frac{2}{\sqrt{7} - 1} &= \frac{\sqrt{7} + 1}{3} = 1 + \frac{\sqrt{7} - 2}{3}, \\
\frac{3}{\sqrt{7} - 2} &= \sqrt{7} + 2 = 4 + (\sqrt{7} - 2)
\end{aligned}
$$
이다. 오른쪽 끝의 더한 수는 모두 $0$과 $1$ 사이이다. 따라서 $G(x)$, $G^2(x)$, $G^3(x)$, $G^4(x)$는 차례로
$$
\begin{gathered}
\frac{\sqrt{7} - 1}{3}, \quad \frac{\sqrt{7} - 1}{2}, \\
\frac{\sqrt{7} - 2}{3}, \quad \sqrt{7} - 2
\end{gathered}
$$
이다. $G^4(x) = x$이므로 [[gauss-transformation|가우스 변환]]의 (1)의 (ii)에 의해 숫자는 $1, 1, 1, 4$가 되풀이된다.

**2.** 네 개마다 $1$이 셋이므로 $1$의 비율은 $\tfrac{3}{4}$으로 수렴한다. $n = 4j + r$($0 \le r < 4$)이면 처음 $n$개의 숫자의 곱은 $4^j$이다. 기하평균은 $\exp\bigl(\tfrac{j}{n} \ln 4\bigr)$이고 $\tfrac{j}{n}$은 $\tfrac{1}{4}$로 수렴하므로, 극한은 $4^{1/4} = \sqrt{2}$이다.

**3.** [[product-formula-for-denominators|수렴분수 분모의 곱 공식]]의 (3)에 의해
$$
\Bigl| \ln q_n + \sum_{k=0}^{n-1} \ln G^k(x) \Bigr| < \ln 2
$$
이다. 궤도의 네 값의 곱은
$$
\begin{aligned}
&\frac{(\sqrt{7} - 2)^2 (\sqrt{7} - 1)^2}{18} \\
&\quad = \frac{(11 - 4\sqrt{7})(8 - 2\sqrt{7})}{18} \\
&\quad = \frac{144 - 54\sqrt{7}}{18} = 8 - 3\sqrt{7}
\end{aligned}
$$
이다. $n = 4j + r$이면 합은 $j \ln (8 - 3\sqrt{7})$에 $\ln G^k(x)$ 꼴의 항 세 개 이하를 더한 것이므로, $n$으로 나눈 값은 $\tfrac{1}{4} \ln(8 - 3\sqrt{7})$로 수렴한다. $(8 - 3\sqrt{7})(8 + 3\sqrt{7}) = 1$이므로 구하는 극한은
$$
\frac{1}{4} \ln (8 + 3\sqrt{7})
$$
이고 약 $0.692$이다.

**4.** 거의 모든 수에서 $1$의 비율은 [[digit-frequencies-of-continued-fractions|연분수 숫자의 빈도]]의 (3)의 (i)에 의해 $\dfrac{1}{\ln 2} \ln \dfrac{4}{3}$, 약 $0.415$로 수렴한다. 기하평균은 [[khinchin-constant|힌친 상수]]의 (1)의 (iii)에 의해 $K_0$, 약 $2.685$로 수렴한다. $\dfrac{1}{n} \ln q_n$은 [[levy-constant|레비의 정리]]의 (1)에 의해 $\dfrac{\pi^2}{12 \ln 2}$, 약 $1.187$로 수렴한다. $\tfrac{3}{4}$, $\sqrt{2}$, $\tfrac{1}{4} \ln(8 + 3\sqrt{7})$은 모두 이 값들과 다르므로 $x$는 세 정리 모두에서 영집합에 드는 수이다.
:::

:::exercise[홀수인 숫자의 비율]
$0 < x < 1$인 거의 모든 $x$에서, $x$의 연분수의 처음 $n$개의 숫자 가운데 홀수인 것의 비율이 $n$이 커질 때
$$
\frac{1}{\ln 2} \ln \frac{\pi}{2}
$$
로 수렴함을 보여라. 짝수인 것의 비율의 극한은 얼마인가?
:::

:::solution
$A = \{a \in \mathbb{N}^{\mathbb{N}} : a_1\text{은 홀수}\}$는 앞 $1$자리로 정해지므로 $\mathcal{C}_{\mathbb{N}}$의 원소이다. $a_{k+1}$이 홀수인 것은 $\operatorname{shift}^k(a) \in A$인 것과 같다. [[gauss-transformation-is-ergodic|가우스 변환은 에르고딕]]의 (4)와 [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)의 (b)에 의해 $\gamma$-거의 모든 $a$에서 홀수의 비율은 $\gamma(A)$로 수렴한다. [[gauss-transformation|가우스 변환]]의 (1)의 (ii)에 의해 $a$는 $\theta(a)$의 숫자 열이므로, 그 항목의 (2)의 (iv)에 의해 $0 < x < 1$인 거의 모든 $x$에서 비율이 $\gamma(A)$로 수렴한다.

$\gamma(A)$를 구한다. [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 (2)의 (iii)에 의해 자연수 $j$에서
$$
\begin{aligned}
&\gamma([2j - 1]) \\
&\  = \frac{1}{\ln 2} \ln\Bigl(1 + \frac{1}{(2j-1)(2j+1)}\Bigr) \\
&\  = \frac{1}{\ln 2} \ln \frac{(2j)^2}{(2j-1)(2j+1)}
\end{aligned}
$$
이다. [[wallis-product|월리스 곱]]의 (1)에 의해 $j = 1, \dots, m$에 걸친 $\dfrac{(2j)^2}{(2j-1)(2j+1)}$의 곱은 $w_m$이다. 그러므로 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
\gamma(A) &= \sum_{j=1}^{\infty} \gamma([2j-1]) \\
&= \lim_{m \to \infty} \frac{\ln w_m}{\ln 2}
\end{aligned}
$$
이다. 월리스 곱의 (4)에 의해 $w_m$은 $\tfrac{\pi}{2}$로 수렴하고 $\ln$은 연속이므로 $\gamma(A) = \dfrac{1}{\ln 2} \ln \dfrac{\pi}{2}$, 약 $0.6515$이다.

짝수의 비율은 $1$에서 홀수의 비율을 뺀 것이므로 극한은
$$
1 - \frac{\ln(\pi/2)}{\ln 2} = \frac{1}{\ln 2} \ln \frac{4}{\pi}
$$
이고 약 $0.3485$이다.
:::

:::exercise[낱말을 거꾸로 읽었을 때의 빈도]
$u = u_1 \cdots u_n$은 자연수를 글자로 하는 길이 $n \ge 1$인 낱말이고 $\tilde{u} = u_n \cdots u_1$이다. $u$의 $p_n(u)$, $p_{n-1}(u)$, $q_n(u)$, $q_{n-1}(u)$를 $p$, $p'$, $q$, $q'$으로 쓴다.

1. 다음 등식을 보이고, $\tilde{u}$의 네 수를 $p$, $p'$, $q$, $q'$으로 나타내어라.
   $$
   \begin{aligned}
   &\begin{pmatrix} u_1 & 1 \\ 1 & 0 \end{pmatrix} \cdots \begin{pmatrix} u_n & 1 \\ 1 & 0 \end{pmatrix} \\
   &\qquad = \begin{pmatrix} q & q' \\ p & p' \end{pmatrix}
   \end{aligned}
   $$
2. $\gamma([\tilde{u}]) = \gamma([u])$임을 보여라.
3. $L(\tilde{u}) = L(u)$인 것은 정확히 $p = q'$일 때임을 보이고, $u = 112$에서 $\gamma([u])$, $L(u)$, $L(\tilde{u})$를 구하여라.
:::

:::solution
**1.** $n$에 대한 귀납법을 쓴다. $n = 1$이면 $q = u_1$, $q' = 1$, $p = 1$, $p' = 0$이므로 등식이 성립한다. $u$에서 성립하면 자연수 $a$에 대하여
$$
\begin{aligned}
&\begin{pmatrix} q & q' \\ p & p' \end{pmatrix} \begin{pmatrix} a & 1 \\ 1 & 0 \end{pmatrix} \\
&\qquad = \begin{pmatrix} a q + q' & q \\ a p + p' & p \end{pmatrix}
\end{aligned}
$$
이고, [[continued-fraction-convergents|수렴분수와 점화식]]의 점화식에 의해 오른쪽은 $ua$의 행렬이다.

왼쪽의 행렬 $\begin{pmatrix} u_i & 1 \\ 1 & 0 \end{pmatrix}$은 전치해도 그대로이다. [[transpose|전치행렬]]의 (4)에 의해 곱의 전치는 전치를 거꾸로 곱한 것이므로, $\tilde{u}$의 행렬은 $u$의 행렬의 전치이다. 따라서 $\tilde{u}$에서는
$$
\begin{gathered}
q_n(\tilde{u}) = q, \quad q_{n-1}(\tilde{u}) = p, \\
p_n(\tilde{u}) = q', \quad p_{n-1}(\tilde{u}) = p'
\end{gathered}
$$
이다.

**2.** [[digit-frequencies-of-continued-fractions|연분수 숫자의 빈도]]의 (2)에서 $\gamma([u])$는 길이 $n$과 $(p + q)(q + q')$만으로 정해진다. $\tilde{u}$는 길이가 같고, 1에 의해 이 곱은 $(q' + q)(q + p)$가 되어 같은 수이다. 따라서 $\gamma([\tilde{u}]) = \gamma([u])$이다.

**3.** [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 (1)의 (iv)에 의해 $L(u) = \dfrac{1}{q(q + q')}$이고, 1에 의해 $L(\tilde{u}) = \dfrac{1}{q(q + p)}$이다. $q > 0$이므로 두 수가 같은 것은 정확히 $p = q'$일 때이다.

$u = 112$이면 $q_1, q_2, q_3$은 $1, 2, 5$이고 $p_1, p_2, p_3$은 $1, 1, 3$이다. 그러므로 $p = 3$, $q = 5$, $q' = 2$이고 $(p + q)(q + q') = 56$이다. 길이가 홀수이므로
$$
\begin{aligned}
\gamma([112]) &= \frac{1}{\ln 2} \Bigl| \ln\Bigl(1 - \frac{1}{56}\Bigr) \Bigr| \\
&= \frac{1}{\ln 2} \ln \frac{56}{55}
\end{aligned}
$$
이고 약 $0.0260$이다. $L(112) = \tfrac{1}{35}$, $L(211) = \tfrac{1}{40}$이다. 두 낱말의 구간의 길이는 다르지만, $\gamma([112]) = \gamma([211])$이므로 거의 모든 수에서 두 낱말은 같은 비율로 나온다.
:::

:::exercise[숫자들의 조화평균]
1. $s = \sum_{k=1}^{\infty} \dfrac{\gamma([k])}{k}$라 하자. $0 < x < 1$인 거의 모든 $x$에서
   $$
   \lim_{n \to \infty} \frac{n}{\dfrac{1}{a_1(x)} + \cdots + \dfrac{1}{a_n(x)}} = \frac{1}{s}
   $$
   임을 보여라.
2. $\dfrac{1}{s} \le K_0$임을 보여라.
:::

:::solution
**1.** $a \in \mathbb{N}^{\mathbb{N}}$에서 $f(a) = \dfrac{1}{a_1}$이라 하고, 자연수 $m$에 대하여 $a_1 \le m$이면 $g_m(a) = \dfrac{1}{a_1}$, 아니면 $g_m(a) = 0$이라 하자. $g_m$은 값이 유한 개인 앞 $1$자리의 함수이므로 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (4)의 (ii)에 의해 단순함수이고, $\int g_m\,d\gamma = \sum_{k=1}^{m} \dfrac{\gamma([k])}{k}$이다. 모든 $a$에서 $|f(a) - g_m(a)| \le \dfrac{1}{m+1}$이므로 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (7)에 의해 $f$는 적분가능하고 $\int f\,d\gamma = s$이다.

[[gauss-transformation-is-ergodic|가우스 변환은 에르고딕]]의 (4)와 [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)의 (c)에 의해 $\gamma$-거의 모든 $a$에서 $\dfrac{1}{n} \sum_{i=1}^{n} \dfrac{1}{a_i}$은 $s$로 수렴한다. [[gauss-transformation|가우스 변환]]의 (2)의 (iv)에 의해 거의 모든 $x$에서 $\dfrac{1}{n} \sum_{i=1}^{n} \dfrac{1}{a_i(x)}$이 $s$로 수렴한다. $\gamma([1]) > 0$이므로 $s > 0$이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)에 의해 역수는 $\dfrac{1}{s}$로 수렴한다. $\dfrac{1}{s}$은 약 $1.7454$이다.

**2.** $x$를 1의 결론과 [[khinchin-constant|힌친 상수]]의 (1)의 (iii)이 모두 성립하는 수로 잡는다. 두 영집합의 합집합은 [[null-set-of-reals|ℝ 의 영집합]]의 (5)에 의해 영집합이고, $[0, 1]$은 그 (7)에 의해 영집합이 아니므로 그런 $x$가 있다. [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (2)를 $\dfrac{1}{a_1(x)}, \dots, \dfrac{1}{a_n(x)}$에 쓰고 $n$제곱근을 잡으면
$$
\begin{aligned}
&\frac{1}{\bigl(a_1(x) \cdots a_n(x)\bigr)^{1/n}} \\
&\quad \le \frac{1}{n} \sum_{i=1}^{n} \frac{1}{a_i(x)}
\end{aligned}
$$
이다. 역수를 잡으면 조화평균은 기하평균 이하이다. $n$이 커질 때의 극한을 견주면 [[limits-preserve-inequalities|극한과 부등식]]의 (1)에 의해 $\dfrac{1}{s} \le K_0$이다. $K_0$은 약 $2.685$이다.
:::

:::exercise[연분수의 숫자는 얼마나 커지는가]
1. $(c_n)$이 양의 실수열이고 $\sum_{n=1}^{\infty} \dfrac{1}{c_n} < \infty$이면, $0 < x < 1$인 거의 모든 $x$에서 충분히 큰 모든 $n$에 대하여 $a_n(x) < c_n$임을 보여라.
2. $u$가 길이 $n \ge 0$인 낱말이고 $K$가 자연수이면
   $$
   L(u) - \sum_{1 \le a < K} L(ua) \ge \frac{L(u)}{K}
   $$
   임을 보여라.
3. $0 < x < 1$인 거의 모든 $x$에서 $a_n(x) \ge n$인 자연수 $n$이 무한히 많음을 보여라.
4. $0 < x < 1$인 거의 모든 $x$에서 다음을 만족하는 자연수 $n$이 무한히 많음을 보여라.
   $$
   \Bigl| x - \frac{p_n(x)}{q_n(x)} \Bigr| < \frac{1}{n\,q_n(x)^2}
   $$
:::

:::solution
[[gauss-transformation|가우스 변환]]의 (1)의 (ii)와 (2)의 (iv)에 의해, 1과 3은 $\gamma$-거의 모든 숫자 열 $a$에서 보이면 된다.

**1.** 자연수 $K$에 대하여 $D_K = \{a : a_1 \ge K\}$라 하자. [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 (2)의 (iii)과
$$
\begin{aligned}
\prod_{k=1}^{K-1} \Bigl(1 + \frac{1}{k(k+2)}\Bigr) &= \prod_{k=1}^{K-1} \frac{(k+1)^2}{k(k+2)} \\
&= \frac{2K}{K + 1}
\end{aligned}
$$
에서 $\gamma(D_K) = 1 - \dfrac{1}{\ln 2} \ln \dfrac{2K}{K+1} = \dfrac{1}{\ln 2} \ln\Bigl(1 + \dfrac{1}{K}\Bigr)$이다($K = 1$이면 $1$이다). [[natural-logarithm|자연로그]]의 (6)에 의해 $\gamma(D_K) \le \dfrac{1}{K \ln 2}$이다.

$c_n$ 이상인 가장 작은 자연수를 $K_n$이라 하면 $a_n \ge c_n$인 것은 $a_n \ge K_n$인 것과 같다. 가우스 확률은 정상이므로([[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 (3)의 (ii))
$$
\begin{aligned}
&\gamma(\{a : a_n \ge c_n\}) = \gamma(D_{K_n}) \\
&\quad \le \frac{1}{K_n \ln 2} \le \frac{1}{c_n \ln 2}
\end{aligned}
$$
이다. 이 확률들의 합은 유한하므로 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (iii)에 의해 $\gamma$-거의 모든 $a$에서 $a_n \ge c_n$인 $n$은 유한 개뿐이다.

**2.** $q = q_n(u)$, $q' = q_{n-1}(u)$로 쓴다. 숫자 열 위의 가우스 확률의 (1)의 (v)에 의해 $J_{ua}$의 두 끝은 $h_u\bigl(\tfrac{1}{a+1}\bigr)$과 $h_u\bigl(\tfrac{1}{a}\bigr)$이고, 그 (ii)에 의해 $h_u$는 순증가하거나 순감소한다. 그러므로 $1 \le a < K$에 걸친 $L(ua)$의 합은 $\bigl|h_u(1) - h_u\bigl(\tfrac{1}{K}\bigr)\bigr|$이고, $L(u) = |h_u(1) - h_u(0)|$에서 뺀 나머지는
$$
\begin{aligned}
\Bigl|h_u\bigl(\tfrac{1}{K}\bigr) - h_u(0)\Bigr| &= \frac{1/K}{q(q + q'/K)} \\
&= \frac{1}{q(Kq + q')}
\end{aligned}
$$
이다. $L(u) = \dfrac{1}{q(q + q')}$로 나누면 $\dfrac{q + q'}{Kq + q'}$이고, $K(q + q') \ge Kq + q'$이므로 이 수는 $\dfrac{1}{K}$ 이상이다.

**3.** $M \le N$인 자연수 $M$, $N$에 대하여
$$
\begin{aligned}
C_{M,N} = \{a : {}&M \le i \le N\text{인 모든} \\
&i\text{에서 } a_i < i\}
\end{aligned}
$$
로 둔다. 2를 길이 $i - 1$인 낱말 $u$와 $K = i$에 쓰면, $u$로 시작하고 $a_i < i$인 열 전체의 $\lambda_{\mathbb{N}}$-확률은 $\bigl(1 - \tfrac{1}{i}\bigr) L(u)$ 이하이다. $i = M$에서 시작해 허용된 낱말들에 걸쳐 차례로 더하면
$$
\lambda_{\mathbb{N}}(C_{M,N}) \le \prod_{i=M}^{N} \frac{i - 1}{i} = \frac{M - 1}{N}
$$
이다.

$a_n \ge n$인 $n$이 유한 개뿐인 $a$ 전체의 집합을 $E$라 하고, 자연수 $k$, $n$에 대하여 $A_{k,n} = C_{n+1,\ n 2^{k+n}}$으로 둔다. $n 2^{k+n} \ge n + 1$이고 $\lambda_{\mathbb{N}}(A_{k,n}) \le 2^{-k-n}$이므로 $n$에 걸친 합은 $2^{-k}$ 이하이다. $a \in E$이면 $i > n$인 모든 $i$에서 $a_i < i$인 자연수 $n$이 있고 이때 $a \in A_{k,n}$이다. 곧 모든 $k$에서 $E \subseteq \bigcup_{n=1}^{\infty} A_{k,n}$이다. 집합대수 확률공간의 영집합과 거의 어디서나의 (1)의 (ii)에 의해 $E$는 $\lambda_{\mathbb{N}}$-영집합이고, 숫자 열 위의 가우스 확률의 (4)의 (iii)에 의해 $\gamma$-영집합이다.

**4.** 3의 결론이 성립하는 $x$를 잡는다. $a_{n+1}(x) \ge n + 1$인 자연수 $n$은 무한히 많다. 그런 $n$에서 $q_{n+1}(x) \ge a_{n+1}(x)\,q_n(x) \ge (n + 1)\,q_n(x)$이고, [[infinite-continued-fraction|무한 단순 연분수]]의 (3)에 의해
$$
\begin{aligned}
\Bigl| x - \frac{p_n(x)}{q_n(x)} \Bigr| &< \frac{1}{q_n(x)\,q_{n+1}(x)} \\
&\le \frac{1}{(n+1)\,q_n(x)^2}
\end{aligned}
$$
이다. 오른쪽은 $\dfrac{1}{n\,q_n(x)^2}$보다 작다.
:::

:::exercise[분모가 10의 거듭제곱을 넘는 번호]
$0 < x < 1$인 무리수 $x$와 자연수 $m$에 대하여, $q_n(x) \ge 10^m$인 가장 작은 자연수 $n$을 $N_m(x)$라 하자.

1. $N_m(x)$가 언제나 정해지고, $m$이 커질 때 한없이 커짐을 보여라.
2. $\dfrac{1}{n} \ln q_n(x)$가 양의 실수 $c$로 수렴하면 $\dfrac{N_m(x)}{m}$이 $m$이 커질 때 $\dfrac{\ln 10}{c}$으로 수렴함을 보여라.
3. $0 < x < 1$인 거의 모든 $x$에서, 그리고 $x = \dfrac{\sqrt{5} - 1}{2}$에서 $\dfrac{N_m(x)}{m}$의 극한을 구하여라.
:::

:::solution
**1.** [[product-formula-for-denominators|수렴분수 분모의 곱 공식]]의 (1)의 (i)에 의해 $q_n(x) \ge F_{n+1}$이다. 피보나치 수는 한없이 커지므로 $q_n(x) \ge 10^m$인 $n$이 있고, $N_m(x)$가 정해진다. 자연수 $n_0$을 아무것이나 잡으면, $10^m$이 $q_1(x), \dots, q_{n_0}(x)$ 모두보다 커지는 모든 $m$에서 $N_m(x) > n_0$이다. 따라서 $N_m(x)$는 한없이 커진다.

**2.** $N = N_m(x)$로 쓴다. $m$이 충분히 크면 $N \ge 2$이고, $N$은 가장 작은 번호이므로 $q_{N-1}(x) < 10^m \le q_N(x)$이다. 로그를 잡고 $N$으로 나누면
$$
\begin{aligned}
&\frac{N - 1}{N} \cdot \frac{\ln q_{N-1}(x)}{N - 1} \\
&\quad < \frac{m \ln 10}{N} \le \frac{\ln q_N(x)}{N}
\end{aligned}
$$
이다. $m$이 커지면 $N$도 한없이 커지므로 양 끝은 $c$로 수렴한다. [[squeeze-lemma|조임 정리]]의 (2)에 의해 $\dfrac{m \ln 10}{N}$은 $c$로 수렴하고, $c > 0$이므로 $\dfrac{N}{m}$은 $\dfrac{\ln 10}{c}$으로 수렴한다.

**3.** 거의 모든 $x$에서 [[levy-constant|레비의 정리]]의 (1)에 의해 $c = \dfrac{\pi^2}{12 \ln 2}$이므로 극한은
$$
\frac{12 \ln 2\,\ln 10}{\pi^2}
$$
이고 약 $1.9405$이다. 분모의 자릿수를 하나 늘리는 데 평균하여 숫자 두 개에 조금 못 미치게 쓴다.

$x = \tfrac{\sqrt{5} - 1}{2}$이면 $\tfrac{1}{x} = 1 + x$이므로 $G(x) = x$이고 숫자는 모두 $1$이다. 수렴분수 분모의 곱 공식의 (3)에 의해 $\ln q_n(x) + n \ln x$는 유계이므로 $c = -\ln x = \ln \dfrac{1 + \sqrt{5}}{2}$이다. 극한은 $\ln 10$을 이 수로 나눈 것이고 약 $4.785$이다.
:::

:::exercise[구간마다 비가산 개 있는 예외]
$s$, $t$는 $0 \le s < t \le 1$인 실수이다.

1. $J_u$의 두 끝이 모두 $s$ 이상 $t$ 이하인 낱말 $u$가 있음을 보여라.
2. $s < x < t$이고 연분수의 처음 $n$개의 숫자 가운데 $1$의 비율이 $0$으로 수렴하는 무리수 $x$ 전체의 집합은 비가산임을 보여라.
3. $s < x < t$이고 연분수의 처음 $n$개의 숫자의 산술평균이 $2$로 수렴하는 무리수 $x$ 전체의 집합도 비가산임을 보여라.
:::

:::solution
**1.** $r = \tfrac{s + t}{2}$로 두면 $\mathbb{Q}$는 영집합이고 $[r, t)$는 영집합이 아니므로([[null-set-of-reals|ℝ 의 영집합]]의 (3), (7)) $r \le y < t$인 무리수 $y$가 있다. $s < y < t$이다. [[gauss-transformation|가우스 변환]]의 (1)의 (i)에 의해 $y = \theta(a)$인 숫자 열 $a$가 있고, 그 (iii)에 의해 모든 자연수 $n$에서 $y \in J_{a_1 \cdots a_n}$이다. [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 (1)의 (iv)에 의해 이 구간의 길이는 $\tfrac{1}{n^2}$ 이하이다. $\tfrac{1}{n^2}$이 $y - s$와 $t - y$보다 작아지는 $n$을 잡고 $u = a_1 \cdots a_n$으로 두면 된다.

**2.** 1의 낱말 $u$를 잡고 그 길이를 $l$이라 하자. $b \in \{0, 1\}^{\mathbb{N}}$에 대하여 $i$번째 글자가 $2 + b_i$인 열을 $\sigma(b)$라 하고, $x_b = \theta(u\sigma(b))$로 둔다. 가우스 변환의 (1)의 (iii)에 의해 $x_b \in J_u$이므로 $s < x_b < t$이다. $x_b$의 숫자 가운데 $1$은 $l$개 이하이므로 $1$의 비율은 $\tfrac{l}{n}$ 이하이고 $0$으로 수렴한다.

$\theta$는 단사이고 $b$가 다르면 $\sigma(b)$가 다르므로, $b$에 $x_b$를 대응시키는 함수는 단사이다. 문제의 집합이 가산이면 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $\{0, 1\}^{\mathbb{N}}$도 가산이다. 그러면 [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $\mathbb{R}$도 가산이 되어 그 (4)에 어긋난다. 따라서 문제의 집합은 비가산이다.

**3.** 이번에는 $i$가 제곱수 $j^2$이면 $i$번째 글자를 $2 + b_j$로, 제곱수가 아니면 $2$로 둔 열을 $\sigma(b)$라 하고 $x_b = \theta(u\sigma(b))$로 둔다. $b$가 다르면 $\sigma(b)$가 다르므로 2와 같은 까닭으로 이런 $x_b$ 전체의 집합은 비가산이고 $s < x_b < t$이다. $n \ge l$일 때 처음 $n$개의 숫자의 합과 $2n$의 차는 $u$의 글자들에서 오는 $\sum_{i=1}^{l} |u_i - 2|$와 $n$ 이하인 제곱수의 개수의 합을 넘지 않는다. 뒤의 것은 $\sqrt{n}$ 이하이므로 $n$으로 나누면 $0$으로 수렴하고, 산술평균은 $2$로 수렴한다.

[[digit-frequencies-of-continued-fractions|연분수 숫자의 빈도]]의 (3)과 [[khinchin-constant|힌친 상수]]의 (2)에 의해 2와 3의 집합은 모두 영집합이다. 영집합이어도 모든 구간에서 비가산일 수 있다.
:::
