---
title: 고르게 적분가능한 확률변수와 비탈리의 정리
title_en: Uniform Integrability and the Vitali Theorem
aliases: ["고른 적분가능성", "확률수렴과 L1 수렴에 관한 비탈리의 정리", "uniformly integrable random variables", "Vitali convergence theorem for L1"]
kind: theorem
field: probability
msc: ["60A10", "28A20", "60F25"]
level: grad
summary: "확률변수의 모임에서 큰 값이 기댓값에 이바지하는 몫을 한꺼번에 작게 할 수 있다는 성질을 정하고, 작은 사건 위의 적분으로 판정한다. 한 확률변수의 조건부 기댓값의 판 전체가 이 성질을 가짐을 보이고, 확률수렴하는 열이 L¹ 수렴하는 것과 이 성질이 같은 말임을 증명한다."
requires: [probability-space, l1-seminorm, lp-seminorm-on-a-probability-space, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, independence-of-sigma-algebras, dominated-convergence-theorem-for-integrals, fatou-lemma-for-integrals, markov-inequality-and-null-integral, linearity-of-the-measure-integral, real-power]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 6절 Definition 6.1, Remark 6.2 (p.112), Example 6.3, 6.4, Proposition 6.5 (p.113), Corollary 6.6, Theorem 6.7 (p.114)"
    checked: original
    note: "출처는 확률변수의 모임에 대해 정의하고, 한 확률변수의 조건부 기댓값 전체가 이 성질을 갖는다는 것과 L¹ 수렴과의 관계를 다룬다. 이 항목은 조건부 기댓값을 판으로 바꾸어 적는다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.8절 Example 6.8.1 (p.97–98), Definition 6.8.2, Example 6.8.3, Lemma 6.8.4 (p.98), Lemma 6.8.5, Theorem 6.8.6 (p.99), Theorem 6.8.7 (p.100), Lemma 6.8.9, Theorem 6.8.10 (p.101)"
    checked: original
    note: "Lemma 6.8.9 의 증명은 결론을 부정하여 사건의 열을 고른다. 이 항목은 그 자리를 지배 수렴 정리로 바꾸어 사건을 고르지 않는다. (2)의 (i)은 Lemma 6.8.5, (ii)는 Lemma 6.8.4 와 같은 사실이다. 반례 '기댓값이 유계이지만 고르게 적분가능하지 않은 열'은 출처 Example 6.8.3(p.98)과 같은 발상이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/UniformIntegrable.lean:68–70, 546–565"
    checked: original
    note: "라이브러리는 유한 측도에서 Lᵖ 수렴이 측도수렴과 고른 적분가능성을 합친 것과 같다는 꼴로 적는다. 그 가정 UnifIntegrable 은 작은 집합 위의 반노름이 한꺼번에 작다는 것으로, 이 항목의 (1)의 (b)와 같은 꼴이다. 이 항목의 (4)의 (i)은 지수가 1인 경우이다."
  - ref: sandoval-romero-measure-and-integration
    loc: "8.5절 Exercises 8.27–8.28 (p.253–254), Exercise 8.30 (p.254)"
    checked: original
    note: "출처는 연습문제로 다룬다. Exercise 8.27 의 (b)와 (c)는 이 항목의 (2)의 (iii)의 합과 (i)에, Exercise 8.28 의 (b)와 (c)는 (1)에, 비탈리의 정리인 Exercise 8.30 은 (4)의 (i)의 한 방향에 해당한다. 출처의 작은 집합 조건(p.253)에는 적분 안에 절댓값이 없고, 이 항목은 |X| 의 기댓값으로 적는다. 예시 '한 함수로 덮을 수 없지만 고르게 적분가능한 열'은 Exercise 8.27 의 (d)와 같은 발상이다. 출처는 [0, 1] 에서 (k/log k)χ_{[0,1/k]} 를 든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간, 기댓값 $\mathbb{E}(X; A)$, 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, $\mathcal{L}^1(P)$와 L¹ 수렴은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이며, $\mathcal{L}^p(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이다. 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고, $\mathcal{X}$와 $\mathcal{Y}$는 $\mathcal{L}^1(P)$의 부분집합이다.

**고르게 적분가능.** 모든 $\varepsilon > 0$에 대하여 실수 $K \ge 0$이 있어 모든 $X \in \mathcal{X}$에서
$$
\mathbb{E}(|X|; |X| > K) \le \varepsilon
$$
이면 $\mathcal{X}$가 **고르게 적분가능하다**(uniformly integrable)고 한다. 확률변수열 $(X_n)$은 그 항 전체의 집합이 고르게 적분가능할 때 고르게 적분가능하다고 한다. 공집합은 고르게 적분가능하다.

다음이 성립한다.

1. (작은 사건으로 판정하기) $\mathcal{X}$가 고르게 적분가능한 것은 정확히 다음 두 조건이 성립할 때이다.
   - (a) 실수 $C$가 있어 모든 $X \in \mathcal{X}$에서 $\mathbb{E}(|X|) \le C$이다.
   - (b) 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어, $P(A) < \delta$인 모든 사건 $A$와 모든 $X \in \mathcal{X}$에서 $\mathbb{E}(|X|; A) \le \varepsilon$이다.
2. (충분조건)
   - (i) 적분가능한 확률변수 $W$가 있어 모든 $X \in \mathcal{X}$에서 거의 확실히 $|X| \le W$이면 $\mathcal{X}$는 고르게 적분가능하다.
   - (ii) $p > 1$과 실수 $C$가 있어 모든 $X \in \mathcal{X}$에서 $\mathbb{E}(|X|^p) \le C$이면 $\mathcal{X}$는 고르게 적분가능하다.
   - (iii) $\mathcal{L}^1(P)$의 유한 부분집합은 고르게 적분가능하다. $\mathcal{X}$와 $\mathcal{Y}$가 고르게 적분가능하면 $\mathcal{X} \cup \mathcal{Y}$도, $X \in \mathcal{X}$, $Y \in \mathcal{Y}$인 $X + Y$ 전체도 그렇다.
3. (한 확률변수의 판 전체) $X$가 적분가능한 확률변수라 하자. $\mathcal{F}$의 부분 σ-대수 $\mathcal{G}$가 있어 $X$의 $\mathcal{G}$-판이 되는 확률변수 전체는 고르게 적분가능하다.
4. (비탈리의 정리) $(X_n)$이 적분가능한 확률변수의 열이고 확률변수 $X$로 확률수렴한다고 하자.
   - (i) $(X_n)$이 고르게 적분가능한 것은 정확히 $X$가 적분가능하고 $(X_n)$이 $X$로 L¹ 수렴할 때이다.
   - (ii) 모든 $X_n \ge 0$이고 $X$가 적분가능하면, (i)의 두 조건은 $\mathbb{E}(X_n)$이 $\mathbb{E}(X)$로 수렴한다는 것과도 같다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space and $\mathcal{X}, \mathcal{Y} \subseteq \mathcal{L}^1(P)$. We call $\mathcal{X}$ **uniformly integrable** if for every $\varepsilon > 0$ there is a real $K \ge 0$ with $\mathbb{E}(|X|; |X| > K) \le \varepsilon$ for all $X \in \mathcal{X}$. A sequence is uniformly integrable if the set of its terms is.

1. $\mathcal{X}$ is uniformly integrable exactly when (a) there is a real $C$ with $\mathbb{E}(|X|) \le C$ for all $X \in \mathcal{X}$, and (b) for every $\varepsilon > 0$ there is $\delta > 0$ such that $\mathbb{E}(|X|; A) \le \varepsilon$ for all $X \in \mathcal{X}$ and all events $A$ with $P(A) < \delta$.
2. (i) If there is an integrable $W$ with $|X| \le W$ almost surely for each $X \in \mathcal{X}$, then $\mathcal{X}$ is uniformly integrable. (ii) The same holds if $\mathbb{E}(|X|^p) \le C$ for all $X \in \mathcal{X}$, for some $p > 1$ and real $C$. (iii) Finite subsets of $\mathcal{L}^1(P)$ are uniformly integrable. If $\mathcal{X}$ and $\mathcal{Y}$ are, so are $\mathcal{X} \cup \mathcal{Y}$ and the set of all $X + Y$ with $X \in \mathcal{X}$, $Y \in \mathcal{Y}$.
3. Let $X$ be integrable. The set of all random variables that are a $\mathcal{G}$-version of $X$ for some sub-σ-algebra $\mathcal{G}$ of $\mathcal{F}$ is uniformly integrable.
4. (**Vitali**) Let $(X_n)$ be integrable random variables converging in probability to a random variable $X$. (i) $(X_n)$ is uniformly integrable exactly when $X$ is integrable and $X_n \to X$ in L¹. (ii) If all $X_n \ge 0$ and $X$ is integrable, these conditions are also equivalent to $\mathbb{E}(X_n) \to \mathbb{E}(X)$.
:::

## 직관

적분가능한 확률변수 하나에서는 아주 큰 값이 기댓값에 이바지하는 몫을 얼마든지 작게 할 수 있습니다. 기준 $K$를 높이 잡으면 됩니다. 확률변수가 끝없이 많으면 저마다 다른 $K$가 필요할 수 있습니다. 하나의 $K$로 모두를 처리할 수 있다는 것이 고르게 적분가능하다는 말입니다.

보험에 견주어 봅시다. 계약마다 평균 손실이 같더라도, 어떤 계약은 작은 손실이 자주 나고 어떤 계약은 아주 드물게 엄청난 손실이 난다면 위험의 모습이 다릅니다. 뒤의 것이 점점 더 극단으로 가는 모임에서는 기댓값이 점점 드문 사건으로 몰려 갑니다. 극한을 잡으면 그 몫이 사라져 기댓값과 극한의 순서를 바꿀 수 없습니다. (4)는 확률수렴하는 열에서 기댓값이 새어 나가지 않을 조건이 바로 이 성질이라는 정리입니다.

[[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]는 모든 항을 한 함수로 덮을 수 있을 때에 쓰는 정리이고, (2)의 (i)에 의해 그 가정은 고르게 적분가능하다는 것보다 강합니다. 아래의 예에는 한 함수로 덮을 수 없지만 고르게 적분가능한 열이 있습니다. 복소해석에도 [[vitali-convergence-theorem|비탈리의 수렴 정리]]가 있지만 정칙함수열에 대한 다른 정리입니다.

## 증명

:::idea
(1)에서는 사건 $A$를 $|X| \le K$인 부분과 $|X| > K$인 부분으로 나눈다. 앞은 $K\,P(A)$로, 뒤는 정의로 막는다. 거꾸로는 마르코프 부등식으로 $\{|X| > K\}$가 작은 사건이 되게 한다. 나머지는 (1)의 두 조건을 확인하는 일이다.
:::

:::hint
(3)에서 $Y$가 $X$의 $\mathcal{G}$-판이면 $\{|Y| > K\}$는 $\mathcal{G}$의 원소이다. 이 사건 위에서 $|Y|$의 적분을 $|X|$의 적분으로 바꾸어 보라.
:::

:::hint
(4)의 (ii)에서 $|X_n - X| = (X_n - X) + 2(X - X_n)^+$이다. $(X - X_n)^+$을 덮는 함수를 찾아 보라.
:::

:::proof
**(1)** $\mathcal{X}$가 고르게 적분가능하다고 하자. $X \in \mathcal{X}$, 사건 $A$, $K \ge 0$에서
$$
\begin{aligned}
&\mathbb{E}(|X|; A) \\
&\quad \le K\,P(A) + \mathbb{E}(|X|; |X| > K)
\end{aligned}
$$
이다. $\varepsilon = 1$인 $K$와 $A = \Omega$를 넣으면 (a)가 $C = K + 1$로 성립한다. $\varepsilon > 0$이 주어지면 $\varepsilon/2$에 대한 $K$를 잡고 $\delta = \varepsilon/(2K + 2)$로 둔다. $P(A) < \delta$이면 오른쪽은 $\varepsilon$ 이하이다.

거꾸로 (a)와 (b)가 성립한다고 하자. $\varepsilon > 0$에 대하여 (b)의 $\delta$를 잡고 $K > 0$을 $C/K < \delta$가 되게 잡는다. [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (1)에 의해 모든 $X \in \mathcal{X}$에서 $P(|X| > K) \le C/K < \delta$이므로, (b)에 의해 $\mathbb{E}(|X|; |X| > K) \le \varepsilon$이다.

**(2)** (i) $W$ 대신 $|W|$를 써도 되므로 $W \ge 0$이라 하자. $k$번째 항이 $W\chi_{\{W > k\}}$인 열은 모든 점에서 $0$으로 수렴하고 $W$로 막힌다. [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 $\mathbb{E}(W; W > k)$는 $0$으로 수렴한다. 거의 확실히 $|X| \le W$이면 거의 확실히 $|X|\chi_{\{|X| > k\}} \le W\chi_{\{W > k\}}$이므로 $\mathbb{E}(|X|; |X| > k) \le \mathbb{E}(W; W > k)$이다.

(ii) $K > 0$이라 하자. $|X(\omega)| > K$이면 [[real-power|양수의 실수 거듭제곱]]의 (6)에 의해 $|X(\omega)|^{p-1} \ge K^{p-1}$이므로 $|X(\omega)| \le K^{1-p}|X(\omega)|^p$이다. 따라서 $\mathbb{E}(|X|; |X| > K) \le K^{1-p}\,C$이고, $p > 1$이므로 오른쪽은 $K$를 크게 잡아 얼마든지 작게 할 수 있다.

(iii) $\varepsilon > 0$과 $X \in \mathcal{L}^1(P)$에 대하여, $W = |X|$로 (i)을 쓰면 조건에 맞는 자연수 $K$가 있다. 유한집합이면 원소마다 가장 작은 그런 자연수를 잡고 그 가운데 가장 큰 것을 쓴다. $K$가 커지면 $\mathbb{E}(|X|; |X| > K)$는 커지지 않으므로 충분하다. 합집합도 두 $K$ 가운데 큰 것을 쓰면 된다. $X + Y$ 전체에서는 $\mathbb{E}(|X + Y|; A) \le \mathbb{E}(|X|; A) + \mathbb{E}(|Y|; A)$이므로, (1)의 (a)와 (b)를 $\mathcal{X}$와 $\mathcal{Y}$에서 얻은 값으로 확인한다.

**(3)** $\varepsilon > 0$이라 하자. (2)의 (iii)과 (1)에 의해, $P(A) < \delta$이면 $\mathbb{E}(|X|; A) \le \varepsilon$인 $\delta > 0$이 있다. $K > 0$을 $\mathbb{E}(|X|)/K < \delta$가 되게 잡는다. $Y$가 $X$의 $\mathcal{G}$-판이면 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)에 의해 $\mathbb{E}(|Y|) \le \mathbb{E}(|X|)$이므로 $P(|Y| > K) \le \mathbb{E}(|X|)/K < \delta$이다. $\{|Y| > K\} \in \mathcal{G}$이므로 같은 성질에 의해
$$
\begin{aligned}
&\mathbb{E}(|Y|; |Y| > K) \\
&\quad \le \mathbb{E}(|X|; |Y| > K) \le \varepsilon
\end{aligned}
$$
이다. $K$는 $\mathcal{G}$와 $Y$에 무관하다.

**(4)** (i) $(X_n)$이 고르게 적분가능하다고 하자. (1)의 (a)의 $C$를 잡는다. [[probability-space|확률공간과 확률변수]]의 (4)에 의해 거의 확실히 $X$로 수렴하는 부분수열 $(X_{k_j})$가 있다. 거의 확실히 $|X| = \liminf_{j \to \infty} |X_{k_j}|$이므로 [[fatou-lemma-for-integrals|적분의 파투 보조정리]]의 (1)에 의해 $\mathbb{E}(|X|) \le C$이고 $X$는 적분가능하다. $\varepsilon > 0$이라 하자. (2)의 (iii)에 의해 모든 $X_n$과 $X$를 모은 집합은 고르게 적분가능하므로, (1)에 의해 $P(A) < \delta$이면 모든 $n$에서 $\mathbb{E}(|X_n|; A) \le \varepsilon$이고 $\mathbb{E}(|X|; A) \le \varepsilon$인 $\delta > 0$이 있다. 확률수렴하므로 어떤 번호부터 $A_n = \{|X_n - X| > \varepsilon\}$의 확률은 $\delta$보다 작다. 그런 $n$에서
$$
\begin{aligned}
&\mathbb{E}(|X_n - X|) \\
&\quad \le \varepsilon + \mathbb{E}(|X_n|; A_n) + \mathbb{E}(|X|; A_n) \\
&\quad \le 3\varepsilon
\end{aligned}
$$
이다.

거꾸로 $X$가 적분가능하고 $(X_n)$이 $X$로 L¹ 수렴한다고 하자. $\varepsilon > 0$에 대하여 $n > m$이면 $\lVert X_n - X \rVert_1 \le \varepsilon/2$인 $m$을 잡는다. $n > m$이고 $A$가 사건이면
$$
\mathbb{E}(|X_n|; A) \le \mathbb{E}(|X|; A) + \frac{\varepsilon}{2}
$$
이다. $\{X\}$에 (1)의 (b)를 $\varepsilon/2$로 쓰고, 유한집합 $\{X_n : n \le m\}$에 (1)의 (b)를 $\varepsilon$으로 쓴 다음 두 $\delta$ 가운데 작은 것을 잡으면, 모든 $n$에서 (b)의 부등식이 성립한다. $(\lVert X_n \rVert_1)$은 수렴하는 수열이므로 유계이고 (a)도 성립한다. (1)에 의해 $(X_n)$은 고르게 적분가능하다.

(ii) $(X_n)$이 $X$로 L¹ 수렴하면 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 (4)에 의해 $\mathbb{E}(X_n)$은 $\mathbb{E}(X)$로 수렴한다. 거꾸로 $\mathbb{E}(X_n)$이 $\mathbb{E}(X)$로 수렴한다고 하자. $Z_n = (X - X_n)^+$로 두면 $X_n \ge 0$이므로 $0 \le Z_n \le |X|$이다. (2)의 (i)에 의해 $(Z_n)$은 고르게 적분가능하고, $Z_n \le |X_n - X|$이므로 $0$으로 확률수렴한다. (i)에 의해 $\mathbb{E}(Z_n)$은 $0$으로 수렴한다. 모든 점에서 $|X_n - X| = (X_n - X) + 2Z_n$이므로 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]에 의해
$$
\begin{aligned}
&\mathbb{E}(|X_n - X|) \\
&\quad = \mathbb{E}(X_n) - \mathbb{E}(X) + 2\,\mathbb{E}(Z_n)
\end{aligned}
$$
이고 이것은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[한 함수로 덮을 수 없지만 고르게 적분가능한 열]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$이고 $X_n = (2^n/n)\chi_{\{n\}}$이라 합시다. $\mathbb{E}(X_n) = 1/n$이므로 $(X_n)$은 $0$으로 L¹ 수렴하고, (4)에 의해 고르게 적분가능합니다. 모든 $X_n$을 덮는 $W$는 점 $n$에서 $2^n/n$ 이상이어야 하므로 $\mathbb{E}(W) \ge \sum_{n=1}^{\infty} 1/n = \infty$입니다. 적분가능한 함수로는 덮을 수 없습니다.
:::

:::counterexample[기댓값이 유계이지만 고르게 적분가능하지 않은 열]
같은 확률공간에서 $M_n$을 $j > n$이면 $2^n$, $j \le n$이면 $0$인 함수라 합시다. $P(\{j : j > n\}) = 2^{-n}$이므로 $\mathbb{E}(M_n) = 1$입니다. 어떤 $K$를 잡아도 $2^n > K$인 $n$에서 $\mathbb{E}(M_n; M_n > K) = 1$입니다. 이 열은 모든 점에서 $0$으로 수렴하지만 $\mathbb{E}(M_n)$은 $0$으로 수렴하지 않습니다.
:::

:::counterexample[(4)의 (ii)에서 0 이상이라는 가정을 뺀 열]
같은 확률공간에서 $X_n = 2^n\chi_{\{n\}} - 2^{n+1}\chi_{\{n+1\}}$이라 합시다. 모든 $n$에서 $\mathbb{E}(X_n) = 0$이고 $(X_n)$은 모든 점에서 $0$으로 수렴하므로 기댓값은 극한의 기댓값으로 수렴합니다. 그런데 $\mathbb{E}(|X_n|) = 2$이므로 L¹ 수렴하지 않습니다.
:::

## 확인 질문

:::check[(1)에서 (b)만으로 충분하지 않은 까닭은?]
$\Omega$가 한 점으로 된 확률공간이면 $P(A) < 1/2$인 사건은 $\emptyset$뿐이라 (b)는 늘 성립합니다. 값이 $n$인 상수함수 $X_n$의 열은 (b)를 만족하지만 (a)를 만족하지 않고, 고르게 적분가능하지 않습니다.
:::

:::check[(3)에서 $X$의 판을 만드는 σ-대수를 한꺼번에 다 모아도 되는 까닭은?]
증명에서 잡은 $K$가 $\mathbb{E}(|X|)$와, $X$ 하나에 대한 $\delta$만으로 정해지기 때문입니다. 판 $Y$에 관해서는 $\{|Y| > K\}$가 그 σ-대수에 든다는 것과 $\mathbb{E}(|Y|) \le \mathbb{E}(|X|)$만 썼습니다.
:::
