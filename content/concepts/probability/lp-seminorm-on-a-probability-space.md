---
title: 확률공간 위의 Lᵖ 반노름
title_en: "The Lᵖ Seminorm on a Probability Space"
aliases: ["Lᵖ 반노름", "Lᵖ 수렴", "횔더 부등식(확률공간)", "민코프스키 부등식(확률공간)", "Lᵖ 의 완비성", "Lp seminorm", "convergence in Lp", "Hölder's inequality", "Minkowski's inequality", "completeness of Lp"]
kind: theorem
field: probability
msc: ["60A10", "46E30", "28A25"]
level: grad
summary: "확률공간 위에서 절댓값의 p제곱이 적분가능한 확률변수에 Lᵖ 반노름을 정하고, 횔더 부등식과 삼각부등식, p가 커지면 반노름이 커진다는 것, 코시 열이 수렴한다는 것을 증명한다. Lᵖ 수렴하면 확률수렴한다는 것과 공분산의 코시–슈바르츠 부등식도 얻는다."
requires: [probability-space, l1-seminorm, riesz-fischer-theorem, l1-convergence-and-almost-everywhere, weighted-am-gm-inequality, real-power, measurable-function, measure-zero-and-almost-everywhere, integral-of-nonnegative-measurable-function, additivity-of-nonnegative-integral, markov-inequality-and-null-integral, integrable-function-for-a-measure, fatou-lemma-for-integrals, absolute-value, limit-of-sequence, measure-examples]
proof: full
sources:
  - ref: sandoval-romero-measure-and-integration
    loc: "7.2절 Lemma 7.5 (p.199), Theorem 7.6 (p.200), Theorem 7.7 (p.202), 7.3절 Theorem 7.13 (p.206), Theorem 7.20 (p.209–211); Exercise 7.10 (p.217), Exercises 7.24–7.25 (p.219)"
    checked: original
    note: "(1)과 (2)의 증명은 출처와 같이 영 부등식에서 횔더, 횔더에서 민코프스키로 간다. 출처의 완비성은 일반 측도공간에서 파투 보조정리와 지배 수렴으로 증명하고(p.210–211), 이 항목의 (4)는 확률공간이라는 것을 써서 L¹ 의 완비성과 파투 보조정리에서 끌어낸다. 반례 '확률공간이 아닌 곳에서는 (3)의 차례가 없는 경우'는 출처 Exercise 7.10(p.217)이 가리키는 ℕ 의 셈측도에서 든 것이고, p 가 1 보다 작을 때는 출처 Exercise 7.24(p.219)가 거꾸로 된 부등식을 묻는다. 반례 'p가 1보다 작으면 삼각부등식이 깨지는 경우'는 그 부등식이 등호 없이 성립하는 한 경우이고, 지수 1/2 은 출처 Exercise 7.25 도 쓴다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.2절 Definition 6.2.1 (p.84), 6.3절 Theorem 6.3.2, Corollary 6.3.3 (p.88)"
    checked: original
    note: "(3)은 출처 Corollary 6.3.3 과 같은 사실이다. 출처는 횔더 부등식을 증명 없이 적는다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 3.1절 (p.34), 공분산의 부등식 (p.35)"
    checked: original
    note: "출처는 횔더 부등식에서 (3)과 코시–슈바르츠 부등식을 끌어낸다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, $\mathcal{L}^1(P)$와 $\lVert \cdot \rVert_1$은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이다. 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이고, 실수 $r > 0$에 대하여 $0^r = 0$으로 둔다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고 $p$는 $1$ 이상인 실수이다.

**Lᵖ 반노름.** 확률변수 $X$ 가운데 $\mathbb{E}(|X|^p) < \infty$인 것 전체의 집합을 $\mathcal{L}^p(P)$로 쓰고, $X \in \mathcal{L}^p(P)$에서
$$
\lVert X \rVert_p = \bigl(\mathbb{E}(|X|^p)\bigr)^{1/p}
$$
로 정한다. $p = 1$이면 앞의 $\mathcal{L}^1(P)$, $\lVert X \rVert_1$과 같고, $X \in \mathcal{L}^2(P)$인 것은 $X$의 분산이 있다는 것이다.

**Lᵖ 수렴과 코시 열.** $(X_n)$이 $\mathcal{L}^p(P)$의 원소로 된 확률변수열이라 하자. $X \in \mathcal{L}^p(P)$이고 $\lVert X_n - X \rVert_p$가 $0$으로 수렴할 때 $(X_n)$이 $X$로 **Lᵖ 수렴한다**(converges in Lᵖ)고 한다. 모든 $\varepsilon > 0$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 $n$, $k$에서 $\lVert X_n - X_k \rVert_p < \varepsilon$이면 $(X_n)$을 **Lᵖ 코시 열**이라 한다.

다음이 성립한다. 아래에서 $X$, $Y$는 확률변수이다.

1. (횔더 부등식) $p > 1$이고 $q$가 $1/p + 1/q = 1$인 실수이며 $X \in \mathcal{L}^p(P)$, $Y \in \mathcal{L}^q(P)$이면 $XY$는 적분가능하고
   $$
   \mathbb{E}(|XY|) \le \lVert X \rVert_p\,\lVert Y \rVert_q
   $$
   이다.
2. (반노름) $X, Y \in \mathcal{L}^p(P)$이고 $a$가 실수이면 $X + Y$, $aX \in \mathcal{L}^p(P)$이고
   $$
   \begin{aligned}
   &\lVert X + Y \rVert_p \le \lVert X \rVert_p + \lVert Y \rVert_p, \\
   &\lVert aX \rVert_p = |a|\,\lVert X \rVert_p
   \end{aligned}
   $$
   이다. $\lVert X \rVert_p = 0$인 것은 정확히 거의 확실히 $X = 0$일 때이다.
3. ($p$에 관한 단조성) $p \le r$이고 $X \in \mathcal{L}^r(P)$이면 $X \in \mathcal{L}^p(P)$이고 $\lVert X \rVert_p \le \lVert X \rVert_r$이다.
4. (완비성과 수렴)
   - (i) 모든 Lᵖ 코시 열은 $\mathcal{L}^p(P)$의 어떤 원소로 Lᵖ 수렴한다.
   - (ii) $(X_n)$이 $X$로 Lᵖ 수렴하면 확률수렴하고, $\lVert X_n \rVert_p$는 $\lVert X \rVert_p$로 수렴한다. $1 \le s \le p$이면 $(X_n)$은 $X$로 Lˢ 수렴한다.
5. (코시–슈바르츠 부등식) $X$, $Y$의 분산이 있으면 $|\mathbb{E}(XY)| \le \lVert X \rVert_2\,\lVert Y \rVert_2$이고
   $$
   \begin{aligned}
   &|\operatorname{Cov}(X, Y)| \\
   &\quad \le \sqrt{\operatorname{Var}(X)}\,\sqrt{\operatorname{Var}(Y)}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space and $p \ge 1$ a real number, and put $0^r = 0$ for real $r > 0$. Let $\mathcal{L}^p(P)$ be the set of all random variables $X$ with $\mathbb{E}(|X|^p) < \infty$, and put $\lVert X \rVert_p = (\mathbb{E}(|X|^p))^{1/p}$. For $p = 1$ this is the earlier $\mathcal{L}^1(P)$ with its seminorm, and $X \in \mathcal{L}^2(P)$ means that $X$ has a variance. A sequence $(X_n)$ in $\mathcal{L}^p(P)$ **converges in Lᵖ** to $X \in \mathcal{L}^p(P)$ if $\lVert X_n - X \rVert_p$ converges to $0$. It is a **Cauchy sequence in Lᵖ** if for every $\varepsilon > 0$ there is $M$ with $\lVert X_n - X_k \rVert_p < \varepsilon$ for all $n, k \ge M$. Let $X$, $Y$ be random variables.

1. (Hölder's inequality) If $p > 1$, $1/p + 1/q = 1$, $X \in \mathcal{L}^p(P)$ and $Y \in \mathcal{L}^q(P)$, then $XY$ is integrable and $\mathbb{E}(|XY|) \le \lVert X \rVert_p \lVert Y \rVert_q$.
2. If $X, Y \in \mathcal{L}^p(P)$ and $a$ is real, then $X + Y, aX \in \mathcal{L}^p(P)$, $\lVert X + Y \rVert_p \le \lVert X \rVert_p + \lVert Y \rVert_p$ and $\lVert aX \rVert_p = |a| \lVert X \rVert_p$. Moreover $\lVert X \rVert_p = 0$ if and only if $X = 0$ almost surely.
3. If $p \le r$ and $X \in \mathcal{L}^r(P)$, then $X \in \mathcal{L}^p(P)$ and $\lVert X \rVert_p \le \lVert X \rVert_r$.
4. (i) Every Cauchy sequence in Lᵖ converges in Lᵖ to some element of $\mathcal{L}^p(P)$. (ii) If $(X_n)$ converges to $X$ in Lᵖ, then it converges in probability, $\lVert X_n \rVert_p$ converges to $\lVert X \rVert_p$, and $(X_n)$ converges to $X$ in Lˢ whenever $1 \le s \le p$.
5. (Cauchy–Schwarz inequality) If $X$ and $Y$ have variances, then $|\mathbb{E}(XY)| \le \lVert X \rVert_2 \lVert Y \rVert_2$ and $|\operatorname{Cov}(X, Y)| \le \sqrt{\operatorname{Var}(X)} \sqrt{\operatorname{Var}(Y)}$.
:::

## 직관

$\lVert X \rVert_p$는 $|X|$의 크기를 한 수로 나타내는 방법입니다. $p$가 클수록 드물게 나오는 큰 값을 더 무겁게 셉니다. 시험 점수의 평균만 보는 사람과 아주 나쁜 점수 하나를 크게 걱정하는 사람의 차이와 같습니다. 그래서 확률공간에서는 $p$가 커지면 이 수도 커지고, $p$제곱이 적분가능하다는 조건은 강해집니다.

확률공간이라는 것, 곧 전체의 확률이 $1$이라는 것이 여기에 쓰입니다. 전체의 측도가 무한인 공간에서는 작은 값이 넓게 퍼져 있어도 합이 커질 수 있어서 이런 차례가 없습니다.

완비성은 극한을 먼저 알지 못해도 수렴을 말할 수 있게 해 줍니다. 항들이 서로 가까워진다는 것만 확인하면 극한인 확률변수가 있습니다. 제곱이 적분가능한 확률변수의 합을 다룰 때 이 사실이 거듭 쓰입니다.

## 증명

:::idea
횔더 부등식은 두 함수를 반노름이 $1$이 되게 줄인 뒤 영 부등식을 점마다 써서 적분한다. 삼각부등식은 $|X + Y|^p$을 $|X + Y| \cdot |X + Y|^{p-1}$로 나누어 횔더를 두 번 쓴다. 완비성은 (3)으로 $L^1$의 극한을 먼저 찾고, 거의 확실히 수렴하는 부분수열에 파투 보조정리를 써서 그것이 $L^p$의 극한임을 보인다.
:::

:::hint
$p - 1 = p/q$이므로 $|X + Y|^{p-1} \in \mathcal{L}^q(P)$이다.
:::

:::hint
(3)에서는 $|X|^p$과 상수 $1$에 지수 $r/p$로 횔더 부등식을 쓰라.
:::

:::proof
$a \ge 0$이면 $\{|X|^p > a\} = \{|X| > a^{1/p}\}$이므로 $|X|^p$은 확률변수이고 정의에 뜻이 있다.

**(1)** $\lVert X \rVert_p = 0$이면 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 거의 확실히 $X = 0$이므로 $\mathbb{E}(|XY|) = 0$이다. $\lVert Y \rVert_q = 0$일 때도 같다. 둘 다 양수이면 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (3)에 의해 점마다
$$
\begin{aligned}
&\frac{|X|}{\lVert X \rVert_p} \cdot \frac{|Y|}{\lVert Y \rVert_q} \\
&\quad \le \frac{1}{p} \cdot \frac{|X|^p}{\lVert X \rVert_p^p} + \frac{1}{q} \cdot \frac{|Y|^q}{\lVert Y \rVert_q^q}
\end{aligned}
$$
이다. 적분하면 오른쪽은 $1/p + 1/q = 1$이다.

**(2)** $|aX|^p = |a|^p|X|^p$에서 상수배의 식이, 방금 쓴 (3)에서 마지막 문장이 나온다. $p = 1$의 삼각부등식은 $|X + Y| \le |X| + |Y|$를 적분한 것이다. $p > 1$이라 하자. $|X + Y|$는 $|X|$와 $|Y|$ 가운데 큰 것의 $2$배 이하이므로
$$
|X + Y|^p \le 2^p\bigl(|X|^p + |Y|^p\bigr)
$$
이고 $X + Y \in \mathcal{L}^p(P)$이다. $m = \mathbb{E}(|X + Y|^p)$가 $0$이면 끝났다. $m > 0$이라 하고 $1/p + 1/q = 1$인 $q$를 잡으면 $(p - 1)q = p$이므로 $|X + Y|^{p-1} \in \mathcal{L}^q(P)$이고 그 반노름은 $m^{1/q}$이다. (1)에 의해
$$
\begin{aligned}
m &\le \mathbb{E}\bigl(|X|\,|X + Y|^{p-1}\bigr) \\
&\qquad + \mathbb{E}\bigl(|Y|\,|X + Y|^{p-1}\bigr) \\
&\le \bigl(\lVert X \rVert_p + \lVert Y \rVert_p\bigr)\,m^{1/q}
\end{aligned}
$$
이다. $m$은 양의 실수이므로 $m^{1/q}$으로 나누면 왼쪽은 $m^{1 - 1/q} = m^{1/p} = \lVert X + Y \rVert_p$이다.

**(3)** $p = r$이면 자명하다. $p < r$이면 $(|X|^p)^{r/p} = |X|^r$이므로 $|X|^p \in \mathcal{L}^{r/p}(P)$이다. $|X|^p$과 상수 $1$에 지수 $r/p > 1$로 (1)을 쓰면 상수 $1$의 반노름이 $1$이므로
$$
\mathbb{E}(|X|^p) \le \bigl(\mathbb{E}(|X|^r)\bigr)^{p/r}
$$
이다. 두 쪽에 $1/p$제곱을 한다.

**(4)** (i) $(X_n)$이 Lᵖ 코시 열이면 (3)에 의해 L¹ 코시 열이다. [[riesz-fischer-theorem|리스–피셔 정리 (L¹)]]의 (4)에 의해 L¹ 극한 $X$가 있고, [[l1-convergence-and-almost-everywhere|L¹ 수렴과 μ-거의 어디서나 수렴]]의 (1)에 의해 거의 확실히 $X$로 수렴하는 부분수열 $(X_{k_j})$가 있다. 수렴하는 $\omega$ 전체를 $E$라 하면 $E$는 사건이고 $P(E) = 1$이다.

$\varepsilon > 0$에 대하여 $n, k \ge M$이면 $\lVert X_n - X_k \rVert_p < \varepsilon$이 되게 $M$을 잡고 $n \ge M$을 정하자. 거듭제곱 함수는 $[0, \infty)$에서 연속이므로 $E$의 점에서 $|X_n - X_{k_j}|^p$은 $|X_n - X|^p$으로 수렴한다. [[fatou-lemma-for-integrals|적분의 파투 보조정리]]의 (1)을 $|X_n - X_{k_j}|^p\chi_E$에 쓰면, $k_j \ge M$인 모든 $j$에서 그 적분이 $\varepsilon^p$보다 작으므로
$$
\begin{aligned}
&\mathbb{E}(|X_n - X|^p) \\
&\quad = \mathbb{E}\bigl(|X_n - X|^p\chi_E\bigr) \le \varepsilon^p
\end{aligned}
$$
이다. 따라서 $X_n - X \in \mathcal{L}^p(P)$이고, (2)에 의해 $X \in \mathcal{L}^p(P)$이며, $n \ge M$인 모든 $n$에서 $\lVert X_n - X \rVert_p \le \varepsilon$이다.

(ii) (3)에 의해 $\lVert X_n - X \rVert_s \le \lVert X_n - X \rVert_p$이므로 마지막 문장이 성립한다. $s = 1$로 두면 [[probability-space|확률공간과 확률변수]]의 (4)의 (v)에 의해 확률수렴한다. (2)에 의해 $\lVert X_n \rVert_p$와 $\lVert X \rVert_p$의 차는 $\lVert X_n - X \rVert_p$ 이하이다.

**(5)** 첫 부등식은 $p = q = 2$인 (1)과 $|\mathbb{E}(XY)| \le \mathbb{E}(|XY|)$이고, 둘째는 이것을 $X - \mathbb{E}(X)$와 $Y - \mathbb{E}(Y)$에 쓴 것이다.
:::

## 예시와 반례

:::example[L¹에는 들고 L²에는 들지 않는 확률변수]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$에서 $X(n) = (\sqrt{2})^n$이라 합시다. $1 \le p < 2$이면 $\mathbb{E}(X^p) = \sum_{n=1}^{\infty} (2^{p/2 - 1})^n$은 공비가 $1$보다 작은 등비급수의 합이어서 유한합니다. $p = 2$이면 모든 항이 $1$이므로 $\mathbb{E}(X^2) = \infty$입니다.
:::

:::counterexample[확률공간이 아닌 곳에서는 (3)의 차례가 없는 경우]
$\mathbb{N}$의 셈측도에서 $f(n) = 1/n$이라 합시다. $f^2$의 적분 $\sum_{n=1}^{\infty} 1/n^2$은 유한하지만 $f$의 적분은 $\infty$입니다. (3)의 증명에서 상수 $1$이 적분가능하다는 곳이 깨집니다.
:::

:::counterexample[p가 1보다 작으면 삼각부등식이 깨지는 경우]
두 점에 확률 $1/2$씩을 주고 $X$, $Y$를 각각 첫째 점과 둘째 점의 지시함수라 합시다. $p = 1/2$로 같은 식을 쓰면 $(\mathbb{E}(X^{1/2}))^2 = 1/4$이고 $Y$도 같습니다. 그러나 $X + Y = 1$에서는 값이 $1$이어서 $1/4 + 1/4$보다 큽니다.
:::

## 확인 질문

:::check[(4)의 (i)에서 L¹의 극한을 먼저 찾는 것은 왜 괜찮은가?]
(3)에 의해 $\lVert X_n - X_k \rVert_1 \le \lVert X_n - X_k \rVert_p$이므로 Lᵖ 코시 열은 L¹ 코시 열이기도 합니다. 그래서 극한의 후보가 L¹의 완비성에서 나오고, 그것이 Lᵖ의 극한이라는 것은 파투 보조정리로 따로 보입니다.
:::

:::check[(5)에서 $X$와 $Y$를 모두 같은 확률변수로 두면 등호가 성립하는가?]
그렇습니다. $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$이고 오른쪽은 $\sqrt{\operatorname{Var}(X)}$의 제곱이므로 같습니다.
:::
