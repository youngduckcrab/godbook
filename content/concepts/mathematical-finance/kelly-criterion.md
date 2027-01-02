---
title: 켈리 기준
title_en: The Kelly Criterion
aliases: [켈리 기준, 켈리 비율, 로그 성장률, Kelly criterion, Kelly fraction, growth rate]
kind: theorem
field: mathematical-finance
msc: ["91G10", "60F05", "94A17"]
level: undergrad
summary: 확률이 알려진 놀이를 독립으로 되풀이하며 가진 금액의 일정한 비율을 걸 때, 한 번의 로그 증가의 평균을 가장 크게 하는 비율은 하나이다. 큰 수의 법칙에 의해 다른 비율로 얻는 금액보다 커질 확률이 1 로 간다. 결과가 여럿이면 가장 큰 비율은 확률 그대로 나누는 것이다.
requires: [discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, expectation-of-product-of-independent, weak-law-of-large-numbers, relative-entropy, matrix-game, natural-logarithm, laws-of-logarithm, exponential-function, derivative-rules, chain-rule, derivative-and-monotonicity, convexity-by-derivatives, finite-product-of-reals, finite-sum-of-reals, limit-of-sequence, mathematical-induction]
proof: full
sources:
  - ref: miller-kelly-criterion
    loc: "Lemma 3.1, p.8; Definition 3.2, Lemma 3.3, Theorem 3.4, p.9; Lemma 3.5, p.10; Remark 3.10, p.11; Theorem 4.1, pp.14–15"
    checked: original
    note: "이기면 건 만큼 얻고 지면 건 만큼 잃는 놀이, 곧 b = 1 인 경우이다. Lemma 3.3 이 로그 증가의 평균의 식이고 Theorem 3.4 가 가장 큰 비율이다. 출처는 3 절의 첫머리에서 p > q 로 두고(q = 1 − p) 그 비율을 |p − q| 로 적으며, 그 증명의 도함수에서 나오는 것은 p − q 이다. 이 항목은 비율을 0 이상으로 두므로 p < q 이면 0 이 된다. Lemma 3.5 는 가장 큰 값을 섀넌 엔트로피로 적으며 (1)의 상대 엔트로피의 식에서 b = 1 인 경우이다. Remark 3.10 은 로그 증가의 평균의 부호에 따라 금액이 한없이 커지거나 0 으로 간다고 적고, (2)의 (ii)에 해당한다. Theorem 4.1 의 (2)는 비율이 커서 로그 증가의 평균이 음수이면 금액이 상방 마팅게일이라고 적는데, p > q 이고 비율이 양수이면 (2)의 (iii)에 의해 금액의 기댓값은 커진다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Performance/Kelly.lean, kellyGrowth_prod_n_periods 141행, kellyFraction_eq_zero_iff 167행, kellyFraction_pos_iff 177행; MathFinLib/Choice/Performance/KellyNumeraire.lean, kellyDeflatedProb_win 95행, kellyDeflatedProb_lose 102행, kelly_log_le 166행, kellyGrowth_prod_n_periods_le 192행"
    checked: original
    note: "95행과 102행은 이길 확률과 질 확률을 그때의 금액의 배수로 나누면 (1)의 r̄ 의 두 성분이 된다는 것이다. 일반의 b 에서 비율 (pb − (1 − p))/b 가 로그 증가의 평균을 가장 크게 한다는 것이 166행이고, 독립인 n 번의 로그 증가의 평균이 한 번의 n 배라는 것이 141행이다. 166행은 ln x ≤ x − 1 로 증명하고, 이 항목은 순볼록함수의 접선으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률과 독립은 [[discrete-probability-space|이산 확률공간]]과 [[independent-random-variables|독립인 확률변수]]의 것이고, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이며, $\operatorname{D}$는 [[relative-entropy|상대 엔트로피]], $\operatorname{Mix}_m$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이다.

**놀이와 비율.** $0 < p < 1$과 $b > 0$이 실수라 하자. 금액 $1$을 걸면 확률 $p$로 $b$를 얻고 확률 $1 - p$로 건 금액 $1$을 잃는 놀이를 생각한다. 가진 금액 가운데 거는 몫을 **비율**이라 하고 $f \in [0, 1)$로 적는다. 비율 $f$로 한 번 하면 금액은 이길 때 $1 + bf$배, 질 때 $1 - f$배가 된다. $f \in [0, 1)$에서의 값이
$$
\begin{aligned}
g(f) &= p\ln(1 + bf) \\
&\quad + (1 - p)\ln(1 - f)
\end{aligned}
$$
인 함수 $g$를 이 놀이의 **로그 성장률**(growth rate)이라 한다.

**되풀이.** 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 서로 독립인 확률변수 $X_{n,1}, \dots, X_{n,n}$이 있어, 모두 확률 $p$로 $b$를, 확률 $1 - p$로 $-1$을 값으로 갖는다고 하자. $P_n$과 $\mathbb{E}_n$은 그 확률과 기댓값이다. 처음 금액 $W_0 > 0$과 비율 $f$에 대하여
$$
\begin{aligned}
&W_n(f) \\
&= W_0(1 + fX_{n,1}) \cdots (1 + fX_{n,n})
\end{aligned}
$$
으로 둔다. 곧 가진 금액의 몫 $f$를 매번 걸 때 $n$번 뒤의 금액이다.

다음이 성립한다.

1. (**켈리 비율**) $g$는 정확히 한 점
   $$
   f^* = \max\Bigl\{0,\ p - \frac{1 - p}{b}\Bigr\}
   $$
   에서 최댓값을 갖는다. $f^*$을 **켈리 비율**(Kelly fraction)이라 한다. $pb > 1 - p$이면 $f^* > 0$이고
   $$
   \begin{aligned}
   g(f^*) &= \operatorname{D}(\bar{p} \,\|\, \bar{r}) > 0, \\
   \bar{p} &= (p, 1 - p), \\
   \bar{r} &= \Bigl(\frac{1}{1 + b}, \frac{b}{1 + b}\Bigr)
   \end{aligned}
   $$
   이다. $pb \le 1 - p$이면 $f^* = 0$이고 $g(f^*) = 0$이다.
2. (되풀이한 금액) $f \in [0, 1)$이라 하자.
   - (i) 모든 $\varepsilon > 0$에서 $P_n\Bigl(\Bigl|\dfrac{1}{n}\ln\dfrac{W_n(f)}{W_0} - g(f)\Bigr| \ge \varepsilon\Bigr)$은 $n$이 커질 때 $0$으로 수렴한다.
   - (ii) $g(f) > 0$이면 모든 $c > 0$에서 $P_n(W_n(f) > c)$는 $1$로 수렴하고, $g(f) < 0$이면 모든 $c > 0$에서 $P_n(W_n(f) < c)$는 $1$로 수렴한다.
   - (iii) $\mathbb{E}_n(W_n(f)) = W_0\bigl(1 + f(pb - (1 - p))\bigr)^n$이다.
3. (다른 비율과의 비교) $f \in [0, 1)$이고 $f \ne f^*$이면 $P_n(W_n(f^*) > W_n(f))$는 $1$로 수렴한다.
4. (결과가 여럿인 놀이) $m$이 자연수이고 $o_1, \dots, o_m$은 $\frac{1}{o_1} + \cdots + \frac{1}{o_m} = 1$인 양의 실수이며 $p \in \operatorname{Mix}_m$이라 하자. 가진 금액을 $y \in \operatorname{Mix}_m$의 성분대로 결과 $1, \dots, m$에 나누어 걸고, 결과가 $j$이면 금액이 $o_jy_j$배가 되는 놀이를 생각한다. 결과가 $j$일 확률은 $p_j$이다. $p_j > 0$인 모든 $j$에서 $y_j > 0$인 $y$에 대하여
   $$
   \begin{aligned}
   G(y) &= \sum_{p_j > 0} p_j\ln(o_jy_j), \\
   r &= \Bigl(\frac{1}{o_1}, \dots, \frac{1}{o_m}\Bigr)
   \end{aligned}
   $$
   로 두면 $G(y) = \operatorname{D}(p \,\|\, r) - \operatorname{D}(p \,\|\, y)$이다. 따라서 $G$는 $y = p$에서만 최댓값 $\operatorname{D}(p \,\|\, r)$를 갖는다.
:::

:::english
Probability and independence are as in the items on discrete probability spaces and independent random variables, convergence is that of sequences, $\operatorname{D}$ is the relative entropy and $\operatorname{Mix}_m$ is as in the item on matrix games.

**The game and the fraction.** Let $0 < p < 1$ and $b > 0$ be real. Consider a game in which a stake of $1$ gains $b$ with probability $p$ and is lost with probability $1 - p$. The share of the amount held that is staked is called the fraction and written $f \in [0, 1)$. One round with fraction $f$ multiplies the amount by $1 + bf$ after a win and by $1 - f$ after a loss. The function $g$ with the value
$$
\begin{aligned}
g(f) &= p\ln(1 + bf) \\
&\quad + (1 - p)\ln(1 - f)
\end{aligned}
$$
at $f \in [0, 1)$ is called the growth rate of the game.

**Repetition.** For each natural number $n$ let $X_{n,1}, \dots, X_{n,n}$ be mutually independent random variables on a discrete probability space $(\Omega_n, m_n)$, each with the value $b$ with probability $p$ and $-1$ with probability $1 - p$. Write $P_n$ and $\mathbb{E}_n$ for the probability and the expectation. For an initial amount $W_0 > 0$ and a fraction $f$ put
$$
\begin{aligned}
&W_n(f) \\
&= W_0(1 + fX_{n,1}) \cdots (1 + fX_{n,n}) ,
\end{aligned}
$$
the amount after $n$ rounds if the share $f$ of the amount held is staked every time.

The following hold.

1. (Kelly fraction) $g$ attains its maximum at exactly one point,
   $$
   f^* = \max\Bigl\{0,\ p - \frac{1 - p}{b}\Bigr\} ,
   $$
   which is called the Kelly fraction. If $pb > 1 - p$, then $f^* > 0$ and
   $$
   \begin{aligned}
   g(f^*) &= \operatorname{D}(\bar{p} \,\|\, \bar{r}) > 0, \\
   \bar{p} &= (p, 1 - p), \\
   \bar{r} &= \Bigl(\frac{1}{1 + b}, \frac{b}{1 + b}\Bigr) .
   \end{aligned}
   $$
   If $pb \le 1 - p$, then $f^* = 0$ and $g(f^*) = 0$.
2. (The amount after repetition) Let $f \in [0, 1)$.
   - (i) For every $\varepsilon > 0$, $P_n\Bigl(\Bigl|\dfrac{1}{n}\ln\dfrac{W_n(f)}{W_0} - g(f)\Bigr| \ge \varepsilon\Bigr)$ converges to $0$ as $n$ grows.
   - (ii) If $g(f) > 0$, then $P_n(W_n(f) > c)$ converges to $1$ for every $c > 0$; if $g(f) < 0$, then $P_n(W_n(f) < c)$ converges to $1$ for every $c > 0$.
   - (iii) $\mathbb{E}_n(W_n(f)) = W_0\bigl(1 + f(pb - (1 - p))\bigr)^n$.
3. (Comparison with another fraction) If $f \in [0, 1)$ and $f \ne f^*$, then $P_n(W_n(f^*) > W_n(f))$ converges to $1$.
4. (A game with several outcomes) Let $m$ be a natural number, $o_1, \dots, o_m$ positive real numbers with $\frac{1}{o_1} + \cdots + \frac{1}{o_m} = 1$, and $p \in \operatorname{Mix}_m$. Consider the game in which the amount held is divided among the outcomes $1, \dots, m$ according to the components of $y \in \operatorname{Mix}_m$ and is multiplied by $o_jy_j$ when the outcome is $j$. The outcome $j$ has probability $p_j$. For $y$ with $y_j > 0$ whenever $p_j > 0$ put
   $$
   \begin{aligned}
   G(y) &= \sum_{p_j > 0} p_j\ln(o_jy_j), \\
   r &= \Bigl(\frac{1}{o_1}, \dots, \frac{1}{o_m}\Bigr) .
   \end{aligned}
   $$
   Then $G(y) = \operatorname{D}(p \,\|\, r) - \operatorname{D}(p \,\|\, y)$. Hence $G$ attains its maximum $\operatorname{D}(p \,\|\, r)$ at $y = p$ and nowhere else.
:::

## 직관

비율 $f$로 놀이를 되풀이하면 금액은 더해지지 않고 곱해집니다. 이길 때마다 $1 + bf$배, 질 때마다 $1 - f$배입니다. 곱은 로그를 취하면 합이 되고, 합의 평균은 큰 수의 법칙이 다룹니다. 그래서 $n$번 뒤의 금액은 큰 확률로 $W_0\exp(ng(f))$ 꼴의 크기이고, 오래 되풀이했을 때의 크기를 정하는 것은 $g(f)$입니다.

키가 해마다 몇 배로 자라는 나무를 생각해 봅시다. 어떤 해에 $1.5$배, 다음 해에 $0.5$배가 되면 두 해 뒤의 키는 $0.75$배입니다. 배수의 평균은 $1$이지만 나무는 작아졌습니다. 곱해지는 양에서는 배수의 평균보다 로그의 평균이 오랜 뒤의 크기를 말해 줍니다.

(2)의 (iii)은 기댓값이 다른 이야기를 한다는 것을 보입니다. $pb > 1 - p$이면 $W_n(f)$의 기댓값은 $f$가 클수록 큽니다. 그러나 $f$가 너무 크면 $g(f) < 0$이어서 어떤 양수를 정해 두어도 금액이 그보다 작을 확률이 $1$로 갑니다. 드물게 일어나는 아주 큰 금액이 기댓값을 키우는 것입니다.

(4)에서 가장 큰 로그 성장률을 주는 나누기는 배수 $o_j$와 관계없이 확률 $p$ 그대로입니다.

이 정리는 확률 $p$를 정확히 알고, 되풀이가 독립이며, 금액을 얼마든지 잘게 나눌 수 있는 놀이에 대한 것입니다. 로그 성장률을 가장 크게 하는 비율이 무엇인지를 말할 뿐, 어떤 비율로 걸어야 한다거나 놀이를 해야 한다는 말이 아닙니다.

## 증명

:::idea
(1)은 $g$가 순오목이라는 것과 접선의 부등식입니다. (2)와 (3)은 $\ln(1 + fX)$ 꼴의 확률변수에 약한 큰 수의 법칙을 쓴 것이고, (4)는 깁스 부등식입니다.
:::

:::hint
$f^* = 0$일 때는 $g'(0) = 0$이 아닐 수 있습니다. 이때는 $g'(0) \le 0$이면 충분합니다.
:::

:::hint
(3)은 두 금액의 비 $W_n(f^*)/W_n(f)$에 (2)와 같은 방법을 쓰세요.
:::

:::proof
**(1)의 증명.** [[natural-logarithm|자연로그]]의 (2)와 [[chain-rule|연쇄 법칙]]의 (2), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $g$는 구간 $[0, 1)$에서 미분가능하고
$$
\begin{aligned}
g'(f) &= \frac{pb}{1 + bf} - \frac{1 - p}{1 - f} \\
&= \frac{pb - (1 - p) - bf}{(1 + bf)(1 - f)}
\end{aligned}
$$
이다. $f$가 커지면 $\frac{pb}{1 + bf}$는 작아지고 $\frac{1 - p}{1 - f}$는 커지므로 $g'$은 순감소이고, $-g$의 도함수는 순증가이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (3)에 의해 $f \ne f^*$인 모든 $f \in [0, 1)$에서
$$
g(f) < g(f^*) + g'(f^*)(f - f^*)
$$
이다. 여기서 $p - \frac{1 - p}{b} < 1$이므로 $f^* \in [0, 1)$이다.

$pb > 1 - p$이면 $f^* = \frac{pb - (1 - p)}{b} > 0$이고 $g'(f^*) = 0$이므로 $f \ne f^*$에서 $g(f) < g(f^*)$이다. $pb \le 1 - p$이면 $f^* = 0$이고 $g'(0) = pb - (1 - p) \le 0$이므로 $f > 0$에서 $g(f) < g(0) + g'(0)f \le g(0) = 0$이다.

$pb > 1 - p$일 때 $1 + bf^* = p(1 + b)$이고 $1 - f^* = \frac{(1 - p)(1 + b)}{b}$이므로
$$
\begin{aligned}
g(f^*) &= p\ln\frac{p}{1/(1 + b)} \\
&\quad + (1 - p)\ln\frac{1 - p}{b/(1 + b)} \\
&= \operatorname{D}(\bar{p} \,\|\, \bar{r})
\end{aligned}
$$
이다. $p(1 + b) > 1$이므로 $\bar{p} \ne \bar{r}$이고, 상대 엔트로피의 (2)에 의해 이 값은 양수이다.

**되풀이에 대한 사실 (★).** $\varphi$가 $\{b, -1\}$ 위의 실숫값 함수이고 $\mu = p\varphi(b) + (1 - p)\varphi(-1)$이면, 모든 $\varepsilon > 0$에서
$$
P_n\Bigl(\Bigl|\frac{1}{n}\sum_{i=1}^{n} \varphi(X_{n,i}) - \mu\Bigr| \ge \varepsilon\Bigr)
$$
은 $0$으로 수렴한다. 실제로 $X_{n,i}$가 $b$도 $-1$도 아닐 확률은 $0$이고, 그런 값에서 $\varphi$를 $0$으로 정하면 독립인 확률변수의 (4)의 (ii)에 의해 $\varphi(X_{n,1}), \dots, \varphi(X_{n,n})$은 서로 독립이다. 이들은 모두 $\{\varphi(b), \varphi(-1)\}$ 위의 같은 분포를 따르고 그 평균은 $\mu$이므로, [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에 의해 수렴한다.

**(2)의 (i).** $b$와 $-1$에서 $1 + ft > 0$이므로 $\varphi(t) = \ln(1 + ft)$로 둘 수 있고 $\mu = g(f)$이다. [[laws-of-logarithm|로그의 성질]]의 (1)을 [[mathematical-induction|수학적 귀납법]]으로 되풀이하면, 확률 $1$로
$$
\ln\frac{W_n(f)}{W_0} = \sum_{i=1}^{n} \varphi(X_{n,i})
$$
이다. (★)을 쓴다.

**(2)의 (ii).** $g(f) > 0$이라 하고 $\varepsilon = \frac{1}{2}g(f)$로 두자. (i)의 사건의 여사건([[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 그 확률은 $1$에서 (i)의 확률을 뺀 것이다)에서는 $\ln\frac{W_n(f)}{W_0} > \frac{n}{2}g(f)$이다. $\frac{n}{2}g(f) \ge \ln\frac{c}{W_0}$인 모든 $n$에서 이것은 $W_n(f) > c$를 뜻하므로, $P_n(W_n(f) > c)$는 (i)의 확률을 $1$에서 뺀 것 이상이고 $1$로 수렴한다. $g(f) < 0$이면 $\varepsilon = -\frac{1}{2}g(f)$로 둔다. 여사건에서는 $\ln\frac{W_n(f)}{W_0} < \frac{n}{2}g(f)$이고, $\frac{n}{2}g(f) \le \ln\frac{c}{W_0}$인 모든 $n$에서 $W_n(f) < c$이므로 $P_n(W_n(f) < c)$는 $1$로 수렴한다.

**(2)의 (iii).** $\mathbb{E}_n(1 + fX_{n,i}) = 1 + f(pb - (1 - p))$이다. 독립인 확률변수의 (4)의 (ii)에 의해 $1 + fX_{n,1}, \dots, 1 + fX_{n,n}$은 서로 독립이므로, [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (3)과 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 곱의 기댓값은 이 수의 $n$제곱이다.

**(3)의 증명.** $b$와 $-1$에서 $\varphi(t) = \ln(1 + f^*t) - \ln(1 + ft)$로 두면 $\mu = g(f^*) - g(f)$이고 (1)에 의해 $\mu > 0$이다. 확률 $1$로 $\ln W_n(f^*) - \ln W_n(f) = \sum_{i=1}^{n} \varphi(X_{n,i})$이다. (★)에서 $\varepsilon = \mu$로 두면 여사건에서는 이 합이 양수이고 $W_n(f^*) > W_n(f)$이다. 따라서 $P_n(W_n(f^*) > W_n(f))$는 $1$로 수렴한다.

**(4)의 증명.** $r$의 성분은 모두 양수이고 합은 $1$이므로 $r \in \operatorname{Mix}_m$이다. $p$는 $r$로 지배되고, $y$에 둔 가정에 의해 $y$로도 지배된다. $p_j > 0$이면 $o_jy_j = \frac{y_j}{r_j} = \frac{p_j}{r_j} \cdot \frac{y_j}{p_j}$이므로 로그의 성질의 (1)과 (2)에 의해
$$
\begin{aligned}
G(y) &= \sum_{p_j > 0} p_j\ln\frac{p_j}{r_j} - \sum_{p_j > 0} p_j\ln\frac{p_j}{y_j} \\
&= \operatorname{D}(p \,\|\, r) - \operatorname{D}(p \,\|\, y)
\end{aligned}
$$
이다. 상대 엔트로피의 (2)에 의해 $\operatorname{D}(p \,\|\, y) \ge 0$이고 등호는 $y = p$일 때만 성립한다.
:::

## 예시와 반례

:::example[확률이 $0.6$이고 $b = 1$인 놀이]
$f^* = 0.6 - 0.4 = 0.2$이고 $g(f^*) = 0.6\ln 1.2 + 0.4\ln 0.8 \approx 0.0201$입니다. $\bar{p} = (0.6, 0.4)$, $\bar{r} = (0.5, 0.5)$의 상대 엔트로피와 같은 수입니다.
:::

:::counterexample[기댓값은 커지는데 금액은 작아지는 비율]
같은 놀이에서 $f = 0.5$이면 $\mathbb{E}_n(W_n(f)) = W_0 \cdot 1.1^n$이므로 기댓값은 한없이 커집니다. 그러나 $g(0.5) = 0.6\ln 1.5 + 0.4\ln 0.5 \approx -0.0340$이므로 (2)의 (ii)에 의해 모든 $c > 0$에서 $W_n(f) < c$일 확률은 $1$로 갑니다.
:::

:::counterexample[로그 성장률이 $0$이면 (2)의 (ii)를 쓸 수 없다]
$f = 0$이면 $g(0) = 0$이고 $W_n(0)$은 늘 $W_0$입니다. $c > W_0$이면 $P_n(W_n(0) > c) = 0$이고, $c < W_0$이면 $P_n(W_n(0) < c) = 0$입니다.
:::

## 확인 질문

:::check[$p = \frac{1}{2}$이고 $b = 2$이면 켈리 비율은 얼마인가요?]
$pb = 1 > \frac{1}{2}$이므로 $f^* = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}$입니다. 이길 때 $\frac{3}{2}$배, 질 때 $\frac{3}{4}$배이고 $g(f^*) = \frac{1}{2}\ln\frac{9}{8} > 0$입니다.
:::

:::check[(4)에서 모든 배수가 $o_j = m$이고 $p$가 균등 분포이면 가장 큰 로그 성장률은 얼마인가요?]
$r = p$이므로 $\operatorname{D}(p \,\|\, r) = 0$입니다. 똑같이 나누어 걸면 어느 결과에서도 금액이 그대로이고, 다르게 나누면 로그 성장률이 음수입니다.
:::
