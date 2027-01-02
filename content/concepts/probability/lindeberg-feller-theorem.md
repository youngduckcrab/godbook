---
title: 린데베르그–펠러 정리
title_en: "The Lindeberg–Feller Theorem"
aliases: ["일반 확률공간의 린데베르그 조건", "린데베르그의 중심극한정리(측도론)", "펠러의 역", "Lindeberg–Feller theorem", "Lindeberg condition", "Feller's converse", "triangular array"]
kind: theorem
field: probability
msc: ["60F05"]
level: grad
summary: "줄마다 다른 확률공간 위의 독립인 확률변수로 된 삼각배열에서, 린데베르그 조건이 성립하는 것은 줄의 합이 표준정규 누적함수로 분포수렴하고 한 항의 분산의 최댓값이 0 으로 갈 때와 같다는 것을 특성함수로 증명한다."
requires: [levy-continuity-theorem, characteristic-function-of-a-distribution, weak-convergence-of-distribution-functions, probability-space, law-of-a-random-variable, independence-of-sigma-algebras, expectation-of-independent-products, linearity-of-the-measure-integral, markov-inequality-and-null-integral, lindeberg-condition, lindeberg-central-limit-theorem, standard-normal-cumulative-function, finite-sum-of-reals, maximum-of-finite-set, complex-exponential-function, addition-law-of-complex-exponential, complex-triangle-inequality, modulus-of-complex-number, continuity-of-complex-operations, natural-logarithm, laws-of-exponential-function, indicator-function, central-limit-theorem-on-a-probability-space]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 10절 Theorem 10.3 (p.61)"
    checked: original
    note: "출처 Theorem 10.3 은 분포가 같지 않은 독립인 확률변수의 합에 대한 정리이고 증명은 적지 않는다. 인쇄된 가정은 2 + δ 차 절대적률의 상한이 유한하고 분산의 급수 Σσ_j² 이 수렴한다는 것이다. 이 가정으로는 결론이 나오지 않는다. X_1 이 1 과 −1 을 확률 1/2 씩 갖고 나머지가 모두 0 이면 가정이 성립하는데 표준화한 합은 늘 X_1 이다. 이 항목은 출처의 가정 대신 린데베르그 조건을 쓴다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Theorem 3.4.3 (p.43)"
    checked: original
    note: "출처는 분포가 같은 경우를 특성함수로 증명한다. 이 항목의 (2)는 같은 길을 항마다 분포가 다른 배열에 쓴 것이다."
  - ref: guney-theory-of-statistics
    loc: "6.3절 Theorem 6.11 (p.45–46)"
    checked: original
    note: "(3)에서 린데베르그 조건으로부터 분포수렴을 얻는 쪽이다. 분산의 최댓값이 0 으로 간다는 것, 항마다의 특성함수의 어림, 곱의 차를 합으로 누르는 부등식을 차례로 쓰는 길이 같다. 거꾸로 가는 쪽은 이 정리의 진술에 들어 있지 않다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Laws/LindebergCLT.lean, norm_charFun_map_sub_le (70행), tendstoInDistribution_sum_of_lindeberg (139행)"
    checked: original
    note: "행마다 확률공간이 달라도 되는 배열에서 린데베르그 조건으로부터 분포수렴을 얻는다. 평균의 합과 분산의 합이 수렴하기만 하면 되고 극한의 분산이 0 인 경우도 넣는다. 70행은 항 하나의 특성함수를 분산과 큰 값의 몫으로 어림하는 부등식으로, (2)의 증명이 항마다 쓰는 어림과 같은 종류이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률변수, $\mathbb{E}(X; A)$, 분산은 [[probability-space|확률공간과 확률변수]]의 것이고 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]], 분포수렴은 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]], $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]], 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

**삼각배열.** 자연수 $n$마다 자연수 $r_n$, 확률공간 $(\Omega_n, \mathcal{F}_n, P_n)$과 그 위의 독립이고 분산이 있는 확률변수 $X_{n,1}, \dots, X_{n,r_n}$이 주어져 있을 때, 이것을 **삼각배열**(triangular array)이라 하고 $(X_{n,k})$로 쓴다. 확률공간은 $n$마다 달라도 되고, $n$이 다른 확률변수 사이에는 아무 관계도 가정하지 않는다. 어떤 자연수 이상인 $n$에서만 이것들이 주어져 있어도 같은 말을 쓴다. $\mathbb{E}_n$은 $P_n$에 대한 기댓값이고 $k$는 늘 $1 \le k \le r_n$인 정수이다. 모든 $n$, $k$에서 $\mathbb{E}_n(X_{n,k}) = 0$이고 모든 $n$에서 $\sum_{k=1}^{r_n} \mathbb{E}_n(X_{n,k}^2) = 1$이면 **표준화된** 삼각배열이라 한다. 분산이 $0$인 항이 있어도 된다.

**린데베르그 조건.** 표준화된 삼각배열 $(X_{n,k})$와 $\varepsilon > 0$에 대하여
$$
\begin{aligned}
&L_n(\varepsilon) \\
&\quad = \sum_{k=1}^{r_n} \mathbb{E}_n\bigl(X_{n,k}^2;\ |X_{n,k}| > \varepsilon\bigr)
\end{aligned}
$$
으로 둔다. 모든 $\varepsilon > 0$에서 $(L_n(\varepsilon))$이 $0$으로 수렴할 때 $(X_{n,k})$가 **린데베르그 조건**(Lindeberg condition)을 만족한다고 한다.

아래 (1)–(3)에서 $(X_{n,k})$는 표준화된 삼각배열이고
$$
\begin{aligned}
&W_n = X_{n,1} + \dots + X_{n,r_n}, \\
&m_n = \max_{1 \le k \le r_n} \mathbb{E}_n(X_{n,k}^2)
\end{aligned}
$$
이다. 다음이 성립한다.

1. (기본 성질)
   - (i) $0 \le L_n(\varepsilon) \le 1$이고 $m_n \le \varepsilon^2 + L_n(\varepsilon)$이다. 따라서 린데베르그 조건을 만족하면 $(m_n)$은 $0$으로 수렴한다.
   - (ii) 모든 확률공간이 이산 확률공간이면 여기의 삼각배열, 표준화된 것, $L_n(\varepsilon)$, 린데베르그 조건은 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 뜻과 같다.
2. ($n$ 하나에서의 어림) 모든 $n$, 모든 실수 $t$와 $\varepsilon > 0$에서
   $$
   \begin{aligned}
   &\bigl|\varphi_{W_n}(t) - \exp(-t^2/2)\bigr| \\
   &\quad \le t^2L_n(\varepsilon) + \frac{|t|^3\varepsilon}{6} + \frac{t^4m_n}{8}
   \end{aligned}
   $$
   이다. 여기서 $\varphi_{W_n}$은 $W_n$의 [[characteristic-function-of-a-distribution|특성함수]]이다.
3. (린데베르그–펠러 정리) 다음은 서로 같은 말이다.
   - (a) $(X_{n,k})$가 린데베르그 조건을 만족한다.
   - (b) $(W_n)$이 $\Phi$로 분포수렴하고 $(m_n)$이 $0$으로 수렴한다.
4. (표준화하지 않은 배열) $(Y_{n,k})$가 삼각배열이고 $\mu_{n,k} = \mathbb{E}_n(Y_{n,k})$, $s_n \ge 0$, $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}(Y_{n,k})$라 하자.
   - (i) 모든 $n$에서 $s_n > 0$이면 $X_{n,k} = (Y_{n,k} - \mu_{n,k})/s_n$으로 정한 배열은 표준화된 삼각배열이고
     $$
     \begin{aligned}
     &L_n(\varepsilon) = \frac{1}{s_n^2} \sum_{k=1}^{r_n} \\
     &\quad \mathbb{E}_n\bigl((Y_{n,k} - \mu_{n,k})^2; \\
     &\qquad |Y_{n,k} - \mu_{n,k}| > \varepsilon s_n\bigr)
     \end{aligned}
     $$
     이다. 이 배열이 린데베르그 조건을 만족하면 $\frac{1}{s_n}\sum_{k=1}^{r_n} (Y_{n,k} - \mu_{n,k})$의 열은 $\Phi$로 분포수렴한다.
   - (ii) $s_n = 0$이면 거의 확실히 모든 $k$에서 $Y_{n,k} = \mu_{n,k}$이고, 그 $n$에서는 표준화한 것이 정해지지 않는다.
:::

:::english
For each natural number $n$ let a natural number $r_n$, a probability space $(\Omega_n, \mathcal{F}_n, P_n)$ and independent random variables $X_{n,1}, \dots, X_{n,r_n}$ on it with a variance be given. This is a **triangular array** $(X_{n,k})$. The spaces may depend on $n$, and nothing is assumed about random variables with different $n$; the same words are used when the rows are given only for all $n$ from some natural number on; $\mathbb{E}_n$ is the expectation for $P_n$ and always $1 \le k \le r_n$. The array is **standardized** if $\mathbb{E}_n(X_{n,k}) = 0$ for all $n$, $k$ and $\sum_{k=1}^{r_n} \mathbb{E}_n(X_{n,k}^2) = 1$ for all $n$; terms of variance $0$ are allowed. For a standardized array and $\varepsilon > 0$ put $L_n(\varepsilon) = \sum_{k=1}^{r_n} \mathbb{E}_n(X_{n,k}^2; |X_{n,k}| > \varepsilon)$. The array satisfies the **Lindeberg condition** if $(L_n(\varepsilon))$ converges to $0$ for every $\varepsilon > 0$. In (1)–(3) let $(X_{n,k})$ be standardized, $W_n = X_{n,1} + \dots + X_{n,r_n}$ and $m_n = \max_{1 \le k \le r_n} \mathbb{E}_n(X_{n,k}^2)$.

1. (i) $0 \le L_n(\varepsilon) \le 1$ and $m_n \le \varepsilon^2 + L_n(\varepsilon)$; hence $(m_n)$ converges to $0$ under the Lindeberg condition. (ii) If all the spaces are discrete probability spaces, these notions agree with those defined for discrete probability spaces.
2. For all $n$, all real $t$ and $\varepsilon > 0$, $|\varphi_{W_n}(t) - \exp(-t^2/2)| \le t^2L_n(\varepsilon) + |t|^3\varepsilon/6 + t^4m_n/8$, where $\varphi_{W_n}$ is the characteristic function of $W_n$.
3. (Lindeberg–Feller theorem) The following are equivalent: (a) $(X_{n,k})$ satisfies the Lindeberg condition; (b) $(W_n)$ converges in distribution to $\Phi$ and $(m_n)$ converges to $0$.
4. Let $(Y_{n,k})$ be a triangular array, $\mu_{n,k} = \mathbb{E}_n(Y_{n,k})$, $s_n \ge 0$ and $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}(Y_{n,k})$. (i) If $s_n > 0$ for all $n$, then $X_{n,k} = (Y_{n,k} - \mu_{n,k})/s_n$ is a standardized triangular array and $L_n(\varepsilon) = \frac{1}{s_n^2} \sum_{k=1}^{r_n} \mathbb{E}_n((Y_{n,k} - \mu_{n,k})^2; |Y_{n,k} - \mu_{n,k}| > \varepsilon s_n)$. If this array satisfies the Lindeberg condition, then $\frac{1}{s_n}\sum_{k=1}^{r_n} (Y_{n,k} - \mu_{n,k})$ converges in distribution to $\Phi$. (ii) If $s_n = 0$, then almost surely $Y_{n,k} = \mu_{n,k}$ for all $k$, and the standardization is not defined for that $n$.
:::

## 직관

합의 분산 $1$을 여러 항이 나누어 냅니다. $L_n(\varepsilon)$은 그 가운데 절댓값이 $\varepsilon$보다 큰 값이 낸 몫입니다. 린데베르그 조건은 어떤 문턱 $\varepsilon$을 정해도 $n$이 커지면 이 몫이 사라진다는 말입니다. 곧 흔들림이 거의 다 잔 떨림에서 온다는 뜻입니다. 그러면 항들의 분포가 서로 달라도 합은 표준정규에 가까워집니다.

거꾸로도 성립할까요? 항이 하나뿐이고 그 항이 이미 표준정규에 가까우면 합은 표준정규로 가지만 잔 떨림의 합은 아닙니다. 이런 경우를 빼려면 어느 항도 혼자서 눈에 띄는 분산을 내지 않는다고 해야 합니다. 그것이 $m_n$이 $0$으로 간다는 조건이고, 이 조건을 더하면 역이 성립합니다. 어느 항도 크지 않은데 합이 표준정규로 간다면, 드물게 큰 값을 내는 항들에 기댈 수는 없다는 것입니다.

이산 확률공간에서는 (a)에서 분포수렴이 나온다는 것이 [[lindeberg-central-limit-theorem|린데베르그의 중심극한정리]]의 (2)입니다. 거기서는 항을 하나씩 바꾸어 증명했고, 여기서는 특성함수로 증명합니다.

## 증명

:::idea
항마다 특성함수를 $\exp(-t^2\mathbb{E}_n(X_{n,k}^2)/2)$과 견주면, 이 수들의 곱이 정확히 $\exp(-t^2/2)$이다. 역방향에서는 곱 대신 지수의 합으로 옮긴다. $m_n$이 작으면 $\varphi$와 $\exp(\varphi - 1)$이 가까우므로 $\sum_k \mathbb{E}_n(1 - \cos(tX_{n,k}))$가 $t^2/2$로 간다는 것을 얻는다.
:::

:::hint
(2)에서는 $\min\{t^2x^2,\ |t|^3|x|^3/6\}$을 $|x| > \varepsilon$이면 $t^2x^2$으로, 아니면 $|t|^3\varepsilon x^2/6$으로 누르라.
:::

:::hint
(3)의 역방향에서는 $t^2x^2/2 - 1 + \cos(tx)$가 늘 $0$ 이상이고, $|x| > \varepsilon$이면 $x^2(t^2/2 - 2/\varepsilon^2)$ 이상이라는 것을 쓰라. $t$를 $\varepsilon$에 맞추어 크게 잡는다.
:::

:::proof
"특성함수 항목"은 [[characteristic-function-of-a-distribution|분포의 특성함수]]이다. $\varphi_{n,k}$를 $X_{n,k}$의 특성함수, $v_{n,k} = \mathbb{E}_n(X_{n,k}^2)$으로 쓴다. $\sum_k v_{n,k} = 1$이고 $0 \le v_{n,k} \le m_n$이다.

**(1)** (i) 첫 부등식은 $L_n(\varepsilon) \le \sum_k v_{n,k} = 1$이다. $v_{n,k}$를 $|X_{n,k}| \le \varepsilon$인 부분과 그 밖으로 나누면 앞은 $\varepsilon^2$ 이하, 뒤는 $L_n(\varepsilon)$ 이하이다. 린데베르그 조건을 만족하면 충분히 큰 모든 $n$에서 $m_n \le 2\varepsilon^2$이다.

(ii) 이산 확률공간에서 기댓값, 분산, 독립의 뜻이 같고([[probability-space|확률공간과 확률변수]]의 (2), [[independence-of-sigma-algebras|σ-대수의 독립]]의 (7)) $\mathbb{E}_n(X^2; |X| > \varepsilon) = \mathbb{E}_n(X^2\chi_{\{|X| > \varepsilon\}})$이다.

**(2)** 특성함수 항목의 (2)의 (iii)에 $u = tX_{n,k}$를 넣고 평균을 취하면
$$
\begin{aligned}
&\Bigl|\varphi_{n,k}(t) - 1 + \frac{t^2v_{n,k}}{2}\Bigr| \\
&\quad \le \mathbb{E}_n\Bigl(\min\Bigl\{t^2X_{n,k}^2, \\
&\qquad\qquad \frac{|t|^3|X_{n,k}|^3}{6}\Bigr\}\Bigr) \\
&\quad \le t^2\,\mathbb{E}_n\bigl(X_{n,k}^2;\ |X_{n,k}| > \varepsilon\bigr) \\
&\qquad + \frac{|t|^3\varepsilon\,v_{n,k}}{6}
\end{aligned}
$$
이다. 또 $x \ge 0$이면 $0 \le \exp(-x) - 1 + x \le x^2/2$이므로
$$
\begin{aligned}
&\Bigl|\exp\Bigl(-\frac{t^2v_{n,k}}{2}\Bigr) - 1 + \frac{t^2v_{n,k}}{2}\Bigr| \\
&\quad \le \frac{t^4v_{n,k}^2}{8} \le \frac{t^4m_nv_{n,k}}{8}
\end{aligned}
$$
이다. ($\exp(-x) - 1 + x$는 $0$에서 $x$까지 $1 - \exp(-y)$를 적분한 것이고 $0 \le 1 - \exp(-y) \le y$이다.) 두 식을 합쳐 $|\varphi_{n,k}(t) - \exp(-t^2v_{n,k}/2)|$의 상한을 얻고 $k$에 대하여 더하면 주어진 식의 오른쪽이 된다.

특성함수 항목의 (3)의 (iv)에 의해 $\varphi_{W_n}(t)$는 $\varphi_{n,k}(t)$들의 곱이고, $\exp(-t^2v_{n,k}/2)$들의 곱은 $\exp(-t^2/2)$이다. 모두 절댓값이 $1$ 이하이므로 특성함수 항목의 (2)의 (iv)로 끝난다.

**(3)** (a)이면 (b)이다. (1)에 의해 $(m_n)$은 $0$으로 수렴한다. $t$와 $\varepsilon$을 고정하고 (2)에서 $n$을 키우면, 충분히 큰 모든 $n$에서 왼쪽은 $|t|^3\varepsilon/6 + \varepsilon$ 이하이다. $\varepsilon$은 임의의 양수이므로 $(\varphi_{W_n}(t))$는 $\exp(-t^2/2) = \varphi_\Phi(t)$로 수렴하고, [[levy-continuity-theorem|레비의 연속성 정리]]의 (3)에 의해 $(W_n)$은 $\Phi$로 분포수렴한다.

(b)이면 (a)이다. 실수 $t$를 고정하고 $d_{n,k} = \varphi_{n,k}(t) - 1$로 두자. $\mathbb{E}_n(X_{n,k}) = 0$이므로 특성함수 항목의 (2)의 (ii)에 의해
$$
|d_{n,k}| \le \frac{t^2v_{n,k}}{2} \le \frac{t^2m_n}{2}
$$
이다. $n$이 충분히 크면 $t^2m_n \le 1$이므로 $|d_{n,k}| \le 1/2$이다. 그런 $n$만 생각한다. $|z| \le 1/2$인 복소수 $z$에서는 지수함수의 급수에 의해
$$
\begin{aligned}
&|\exp(z) - 1 - z| \le \sum_{j=2}^{\infty} \frac{|z|^j}{j!} \\
&\quad \le \frac{|z|^2}{2} \sum_{j=0}^{\infty} |z|^j \le |z|^2
\end{aligned}
$$
이다. $z = d_{n,k}$로 두면 $|\exp(d_{n,k}) - \varphi_{n,k}(t)| \le |d_{n,k}|^2$이고, $\operatorname{Re} d_{n,k} \le 0$이므로 $|\exp(d_{n,k})| \le 1$이다. 특성함수 항목의 (2)의 (iv)에 의해
$$
\begin{aligned}
&\Bigl|\varphi_{W_n}(t) - \exp\Bigl(\sum_{k=1}^{r_n} d_{n,k}\Bigr)\Bigr| \\
&\quad \le \sum_{k=1}^{r_n} |d_{n,k}|^2 \\
&\quad \le \frac{t^2m_n}{2} \sum_{k=1}^{r_n} \frac{t^2v_{n,k}}{2} = \frac{t^4m_n}{4}
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. $(W_n)$이 $\Phi$로 분포수렴하므로 $(\varphi_{W_n}(t))$는 $\exp(-t^2/2)$으로 수렴하고, 따라서 $\exp(\sum_k d_{n,k})$도 그렇다. 절댓값을 취하면([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $\exp(\sum_k \operatorname{Re} d_{n,k})$가 $\exp(-t^2/2)$으로 수렴하고, [[natural-logarithm|자연로그]]가 연속이므로
$$
\begin{aligned}
&\lim_{n \to \infty} \sum_{k=1}^{r_n} \mathbb{E}_n\bigl(1 - \cos(tX_{n,k})\bigr) \\
&\quad = \frac{t^2}{2}
\end{aligned}
$$
이다. $\sum_k v_{n,k} = 1$이므로, $q(x) = t^2x^2/2 - 1 + \cos(tx)$로 두면 $\sum_k \mathbb{E}_n(q(X_{n,k}))$가 $0$으로 수렴한다. 특성함수 항목의 (2)의 (ii)의 실수부에 의해 $q(x) \ge 0$이다. $|x| > \varepsilon$이면 $2 \le 2x^2/\varepsilon^2$이므로
$$
\begin{aligned}
&q(x) \ge \frac{t^2x^2}{2} - 2 \\
&\quad \ge x^2\Bigl(\frac{t^2}{2} - \frac{2}{\varepsilon^2}\Bigr)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\Bigl(\frac{t^2}{2} - \frac{2}{\varepsilon^2}\Bigr)L_n(\varepsilon) \\
&\quad \le \sum_{k=1}^{r_n} \mathbb{E}_n(q(X_{n,k}))
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. 주어진 $\varepsilon > 0$에 대하여 $t = 3/\varepsilon$으로 잡으면 괄호 안은 $5/(2\varepsilon^2) > 0$이므로 $(L_n(\varepsilon))$은 $0$으로 수렴한다.

**(4)** (i) $X_{n,k}$들은 독립이고([[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)) 기댓값이 $0$이며 분산의 합이 $s_n^2/s_n^2 = 1$이다. $L_n(\varepsilon)$의 식은 대입한 것이고 마지막 문장은 (3)이다.

(ii) $s_n = 0$이면 모든 $k$에서 $(Y_{n,k} - \mu_{n,k})^2$의 기댓값이 $0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 거의 확실히 $Y_{n,k} = \mu_{n,k}$이다. 유한 개의 $k$에서 함께 거의 확실하다.
:::

## 예시와 반례

:::example[셋째 절대적률로 확인하기]
표준화된 삼각배열에서 $\sum_{k=1}^{r_n} \mathbb{E}_n(|X_{n,k}|^3)$이 $0$으로 수렴한다고 합시다. $|x| > \varepsilon$이면 $x^2 \le |x|^3/\varepsilon$이므로 $L_n(\varepsilon) \le \frac{1}{\varepsilon}\sum_{k=1}^{r_n} \mathbb{E}_n(|X_{n,k}|^3)$이고 린데베르그 조건이 성립합니다. 지수 $3$ 대신 $\delta > 0$인 $2 + \delta$를 쓰면 $\varepsilon$ 대신 $\varepsilon^\delta$으로 나눈 같은 부등식을 얻습니다.
:::

:::example[유계인 항들의 합]
$(Y_k)$가 한 확률공간 위의 독립인 확률변수열이고 모든 $k$에서 $|Y_k| \le C$, $\mathbb{E}(Y_k) = 0$이며 $s_n^2 = \sum_{k=1}^{n} \operatorname{Var}(Y_k)$이 $\infty$로 발산하고 $s_1 > 0$이라 합시다. $Y_{n,k} = Y_k$, $r_n = n$으로 두면 $\varepsilon s_n > C$인 모든 $n$에서 $\{|Y_k| > \varepsilon s_n\}$이 공집합이므로 $L_n(\varepsilon) = 0$입니다. 따라서 $(Y_1 + \dots + Y_n)/s_n$은 $\Phi$로 분포수렴합니다.
:::

:::counterexample[$(m_n)$이 $0$으로 가지 않으면 역이 성립하지 않는다]
$\Omega_n = \{-1, 1\}^n$의 모든 점에 확률 $2^{-n}$을 주고 $r_n = 1$, $X_{n,1}(\omega) = (\omega_1 + \dots + \omega_n)/\sqrt{n}$이라 합시다. 항이 하나뿐인 표준화된 삼각배열이고, [[central-limit-theorem-on-a-probability-space|일반 확률공간의 중심극한정리]]에 의해 $W_n = X_{n,1}$은 $\Phi$로 분포수렴합니다. 그러나 $m_n = 1$이므로 (1)의 (i)에 의해 $L_n(\varepsilon) \ge 1 - \varepsilon^2$이고 린데베르그 조건은 성립하지 않습니다.
:::

:::counterexample[$(m_n)$이 $0$으로 가지만 린데베르그 조건이 성립하지 않는 경우]
$n \ge 2$에서 $\xi_{n,1}, \dots, \xi_{n,n}$이 독립이고 각각 확률 $1/n$로 $1$, 확률 $1 - 1/n$로 $0$이라 하고, $s_n = \sqrt{1 - 1/n}$, $X_{n,k} = (\xi_{n,k} - 1/n)/s_n$으로 둡시다. $m_n = 1/n$은 $0$으로 갑니다. $\xi_{n,k} = 1$일 때 $X_{n,k} = s_n$이고, $s_n > 1/2$이며 $\xi_{n,k} = 0$일 때의 절댓값이 $1/2$ 이하인 $n \ge 4$에서
$$
\begin{aligned}
&L_n(1/2) = n \cdot \frac{1}{n} \cdot s_n^2 \\
&\quad = 1 - \frac{1}{n}
\end{aligned}
$$
입니다. 이것은 $0$으로 가지 않으므로 (3)에 의해 $(W_n)$은 $\Phi$로 분포수렴하지 않습니다.
:::

## 확인 질문

:::check[린데베르그 조건을 만족하는 배열에서 $r_n$은 반드시 커지는가?]
그렇습니다. $1 = \sum_{k=1}^{r_n} v_{n,k} \le r_nm_n$이므로 $r_n \ge 1/m_n$이고, $(m_n)$이 $0$으로 수렴하므로 $(r_n)$은 $\infty$로 발산합니다.
:::

:::check[분포가 같은 $n$개의 합에서 린데베르그 조건은 어떻게 확인하는가?]
$Y$가 그 공통의 분포를 갖고 기댓값 $0$, 분산 $1$이라 하면 $X_{n,k} = Y_{n,k}/\sqrt{n}$이고 $L_n(\varepsilon) = \mathbb{E}(Y^2; |Y| > \varepsilon\sqrt{n})$입니다. $Y^2$이 적분가능하므로 지배 수렴 정리에 의해 $0$으로 갑니다. 그래서 (3)은 분포가 같은 경우의 중심극한정리를 포함합니다.
:::
