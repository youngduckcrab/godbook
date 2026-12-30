---
title: 거의 확실한 극한과 기댓값
title_en: Almost Sure Limits and Expectations
aliases: [거의 확실한 수렴, 단조 수렴, 지배 수렴, 유계 수렴, 파투의 보조정리, almost sure convergence, monotone convergence, dominated convergence, bounded convergence, Fatou's lemma]
kind: theorem
field: probability
msc: ["60F15", "28A20", "60A10"]
level: undergrad
summary: "경로 공간 위의 함수열이 거의 확실히 수렴한다는 것을 유한한 시각의 확률만으로 판정하고, 극한의 기댓값이 기댓값의 극한과 같아지는 조건들(단조, 평균에서 코시, 지배, 유계)과 파투의 부등식을 증명한다. 극한의 급수 표현이 언제나 주어진 표현만으로 정해지도록 증명한다."
requires: [expectation-on-a-path-space, events-with-determined-probability, path-space-over-countable-times, integral-on-a-set-algebra, null-sets-for-a-set-algebra, pairing-of-natural-numbers, cauchy-iff-convergent, limits-preserve-inequalities, harmonic-series-diverges, geometric-series, well-ordering-principle, operations-on-countable-sets]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 1절의 단조 수렴·파투·지배 수렴 (p.26–27), 부록 B, Theorem 1.8 (p.163), Theorem 1.16 (p.166), Theorem 3.1 (p.169–170)"
    checked: original
    note: "출처는 확률공간의 확률변수열에 대하여 단조 수렴, 파투의 보조정리, 지배 수렴을 적고, 측도공간의 적분에 대한 증명을 부록 B 에 둔다. 지배 수렴은 파투의 보조정리를 2g − |f − f_n| 에 써서 증명한다. 이 항목은 지배 수렴을 뒤의 흔들림의 상한 W_n 에 단조 수렴을 써서 얻고, 파투의 부등식은 뒤의 하한에 단조 수렴을 써서 얻는다. 단조 수렴에서는 𝔼(Y_n) 이 위로 유계라고 가정한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Example 2.4.7 (p.33), 6.1절 Example 6.1.1 (p.83–84), 6.3절 Theorem 6.3.1, Theorem 6.3.5 (p.89), 6.8절 Example 6.8.1 (p.97–98), Theorem 6.8.6 (p.99)"
    checked: original
    note: "Theorem 6.3.5 는 지배 수렴 정리이고 출처는 증명을 싣지 않는다. Theorem 6.8.6 은 확률수렴하는 유계인 확률변수열이 평균에서 수렴한다는 것이다. (5)의 (ii)는 확률수렴 대신 거의 확실한 수렴을 가정한 것이다. Theorem 6.3.1 에는 거의 확실한 수렴에서 확률수렴이 나온다는 것이 있고, (2)의 확률수렴이 이것에 해당한다. 반례 '두 배씩 거는 내기'는 Example 6.1.1 의 가진 돈을 모두 거는 내기에서 p = 1/2 인 경우, 그리고 Example 2.4.7 의 마팅게일과 같은 대상이다. Example 6.8.1 은 구간 [0, 1/n] 위에서 n 인 함수로 평균과 극한이 바뀌지 않는 것을 보이는 같은 발상의 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, $\mathcal{C}_{T,S}$, 확률 $P$는 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 유한 시각의 함수, 기댓값 $\mathbb{E}$, 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 것이며, 거의 확실히와 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 아래에서 $(Y_n)_{n \ge 0}$은 $0$ 이상인 정수로 번호를 붙인 함수 $Y_n : S^T \to \mathbb{R}$의 열이고 $Y : S^T \to \mathbb{R}$이다. "거의 확실히 $Y_n \to Y$"는 $P$-거의 모든 $x$에서 실수열 $(Y_n(x))$가 $Y(x)$로 수렴한다는 뜻이다.

다음이 성립한다.

1. (거의 확실히 수렴한다는 판정) 모든 $Y_n$이 유한 시각의 함수라 하고, 자연수 $k$와 $0 \le m \le M$인 정수 $m$, $M$에 대하여
   $$
   \begin{aligned}
   &D_{k,m,M} \\
   &\ = \Bigl\{ \max_{m \le j \le M} |Y_j - Y_m| \ge \tfrac{1}{k} \Bigr\}
   \end{aligned}
   $$
   로 쓰자. 모든 $k$에서 $\inf_{m \ge 0} \sup_{M \ge m} P(D_{k,m,M}) = 0$이면, 거의 확실히 $(Y_n(x))$는 수렴한다.
2. (뒤의 흔들림) 모든 $Y_n$이 유한 시각의 함수이고 거의 확실히 $(Y_n(x))$가 수렴한다고 하자. 양의 실수 $\varepsilon$과 $n \ge 0$에 대하여
   $$
   D_n(\varepsilon) = \bigcup_{j,\, l \ge n} \{ |Y_j - Y_l| > \varepsilon \}
   $$
   의 확률이 정해지고 $\lim_{n \to \infty} P(D_n(\varepsilon)) = 0$이다. 거의 확실히 $Y_n \to Y$이면 $\{|Y_n - Y| > \varepsilon\}$의 확률도 정해지고 $P(D_n(\varepsilon))$ 이하이다. 따라서 $P(|Y_n - Y| > \varepsilon)$도 $0$으로 수렴한다.

(3)–(6)에서는 $(Y_n)_{n \ge 0}$의 급수 표현의 족이 주어져 있다고 하자. 모든 $Y_n$이 적분가능한 유한 시각의 함수이면 표준 급수 표현들이 그런 족이다.

3. (단조 수렴) 거의 확실히 모든 $n$에서 $Y_n \le Y_{n+1}$이고, 모든 $n$에서 $\mathbb{E}(Y_n) \le C$인 실수 $C$가 있다고 하자. 그러면 거의 확실히 $(Y_n(x))$는 수렴한다. 거의 확실히 $Y_n \to Y$이면 $Y$는 적분가능하고 $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(Y_n)$, $\lim_{n \to \infty} \mathbb{E}(|Y - Y_n|) = 0$이다. 두 부등호의 방향을 함께 바꾸어도 성립한다.
4. (평균에서 코시) 모든 양의 실수 $\varepsilon$에 대하여 $M$ 이상인 모든 $j$, $l$에서 $\mathbb{E}(|Y_j - Y_l|) \le \varepsilon$인 $M$이 있고, 거의 확실히 $Y_n \to Y$라 하자. 그러면 $Y$는 적분가능하고 $\lim_{n \to \infty} \mathbb{E}(|Y - Y_n|) = 0$, $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(Y_n)$이다.
5. (지배 수렴과 유계 수렴) 거의 확실히 $Y_n \to Y$라 하자.
   - (i) 적분가능한 함수 $Z : S^T \to \mathbb{R}$가 있어 거의 확실히 모든 $n$에서 $|Y_n| \le Z$이면, $Y$는 적분가능하고 $\lim_{n \to \infty} \mathbb{E}(|Y - Y_n|) = 0$, $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(Y_n)$이다.
   - (ii) 특히 실수 $C$가 있어 거의 확실히 모든 $n$에서 $|Y_n| \le C$이면 (i)의 결론이 성립한다.
6. (파투의 부등식) 거의 확실히 모든 $n$에서 $Y_n \ge 0$이고 거의 확실히 $Y_n \to Y$이며, 실수 $C$에 대하여 $\mathbb{E}(Y_n) \le C$인 $n$이 끝없이 많다고 하자. 그러면 $Y$는 적분가능하고 $\mathbb{E}(Y) \le C$이다.
7. (여러 열을 한꺼번에) $K$가 가산집합이고 $k \in K$마다 함수열 $(Y_{k,n})_{n \ge 0}$과 함수 $Y_k$가 정해져 있으며, $(k, n)$에 대한 $Y_{k,n}$들의 급수 표현의 족이 주어져 있다고 하자. 거의 확실히 모든 $k$에서 $Y_{k,n} \to Y_k$이고, $k$마다 $(Y_{k,n})_n$이 (3), (4), (5), (6)의 가정 가운데 하나를 만족하되 그 하나는 모든 $k$에서 같은 번호의 것이라 하자($C$와 $Z$는 $k$에 따라 달라도 된다). 그러면 $(Y_k)_{k \in K}$의 급수 표현의 족이 $Y_{k,n}$들의 족만으로 정해진다.
:::

:::english
The path space $S^T$, $\mathcal{C}_{T,S}$ and the probability $P$ are as in the entry on path space over countably many times; functions of finitely many times, the expectation $\mathbb{E}$ and families of series representations as in the entry on expectation on a path space; and "almost surely" and events with determined probability as in the entry on events with determined probability. Below, $(Y_n)_{n \ge 0}$ is a sequence of functions $Y_n : S^T \to \mathbb{R}$ indexed by the integers $n \ge 0$, and $Y : S^T \to \mathbb{R}$. "$Y_n \to Y$ almost surely" means that for $P$-almost every $x$ the real sequence $(Y_n(x))$ converges to $Y(x)$.

The following hold.

1. (A criterion for almost sure convergence) Let every $Y_n$ be a function of finitely many times, and for a natural number $k$ and integers $0 \le m \le M$ write
   $$
   \begin{aligned}
   &D_{k,m,M} \\
   &\ = \Bigl\{ \max_{m \le j \le M} |Y_j - Y_m| \ge \tfrac{1}{k} \Bigr\}.
   \end{aligned}
   $$
   If $\inf_{m \ge 0} \sup_{M \ge m} P(D_{k,m,M}) = 0$ for every $k$, then almost surely $(Y_n(x))$ converges.
2. (Oscillation of the tail) Let every $Y_n$ be a function of finitely many times and let $(Y_n(x))$ converge almost surely. For a positive real number $\varepsilon$ and $n \ge 0$, the probability of
   $$
   D_n(\varepsilon) = \bigcup_{j,\, l \ge n} \{ |Y_j - Y_l| > \varepsilon \}
   $$
   is determined, and $\lim_{n \to \infty} P(D_n(\varepsilon)) = 0$. If $Y_n \to Y$ almost surely, the probability of $\{|Y_n - Y| > \varepsilon\}$ is also determined and is at most $P(D_n(\varepsilon))$. Hence $P(|Y_n - Y| > \varepsilon)$ also converges to $0$.

In (3)–(6) let a family of series representations of $(Y_n)_{n \ge 0}$ be given. If every $Y_n$ is an integrable function of finitely many times, the standard series representations form such a family.

3. (Monotone convergence) Suppose that almost surely $Y_n \le Y_{n+1}$ for all $n$, and that there is a real number $C$ with $\mathbb{E}(Y_n) \le C$ for all $n$. Then almost surely $(Y_n(x))$ converges. If $Y_n \to Y$ almost surely, then $Y$ is integrable, $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(Y_n)$ and $\lim_{n \to \infty} \mathbb{E}(|Y - Y_n|) = 0$. The same holds with both inequalities reversed.
4. (Cauchy in mean) Suppose that for every positive real number $\varepsilon$ there is an $M$ with $\mathbb{E}(|Y_j - Y_l|) \le \varepsilon$ for all $j$, $l$ at least $M$, and that $Y_n \to Y$ almost surely. Then $Y$ is integrable, $\lim_{n \to \infty} \mathbb{E}(|Y - Y_n|) = 0$ and $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(Y_n)$.
5. (Dominated and bounded convergence) Let $Y_n \to Y$ almost surely.
   - (i) If there is an integrable function $Z : S^T \to \mathbb{R}$ such that almost surely $|Y_n| \le Z$ for all $n$, then $Y$ is integrable, $\lim_{n \to \infty} \mathbb{E}(|Y - Y_n|) = 0$ and $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(Y_n)$.
   - (ii) In particular, if there is a real number $C$ such that almost surely $|Y_n| \le C$ for all $n$, the conclusion of (i) holds.
6. (Fatou's inequality) Suppose that almost surely $Y_n \ge 0$ for all $n$, that $Y_n \to Y$ almost surely, and that for a real number $C$ there are infinitely many $n$ with $\mathbb{E}(Y_n) \le C$. Then $Y$ is integrable and $\mathbb{E}(Y) \le C$.
7. (Many sequences at once) Let $K$ be a countable set, let a sequence of functions $(Y_{k,n})_{n \ge 0}$ and a function $Y_k$ be given for each $k \in K$, and let a family of series representations of the $Y_{k,n}$, indexed by $(k, n)$, be given. Suppose that almost surely $Y_{k,n} \to Y_k$ for all $k$, and that for each $k$ the sequence $(Y_{k,n})_n$ satisfies one of the hypotheses of (3), (4), (5), (6), the same number for all $k$ ($C$ and $Z$ may depend on $k$). Then a family of series representations of $(Y_k)_{k \in K}$ is determined by the family of the $Y_{k,n}$ alone.
:::

## 직관

동전 던지기에서 앞면의 비율이 어디로 가는지, 되풀이하는 내기에서 가진 돈이 어떤 값에 자리 잡는지는 모두 함수열의 극한에 관한 물음입니다. 그런데 "극한이 있다"는 유한한 시각만 보아서는 정해지지 않습니다. (1)은 그 물음을 유한한 시각의 확률로 바꿉니다. $m$번째 값에서 $\tfrac{1}{k}$ 이상 벗어나는 일이 앞으로 언젠가 일어날 확률을, $m$을 뒤로 물려 얼마든지 작게 할 수 있으면 됩니다.

극한이 있어도 기댓값이 극한을 따라간다는 보장은 없습니다. 돈을 계속 두 배로 걸어 언젠가 모두 잃는 내기를 생각해 봅시다. 매번의 기댓값은 그대로인데 끝에 남는 돈은 거의 확실히 $0$입니다. 기댓값의 몫이 점점 드문 경우로 몰려, 작은 구멍으로 물이 새듯 극한에서 사라진 것입니다. (3), (4), (5)는 새지 않게 하는 조건들이고, (6)은 이런 조건이 없어도 $0$ 이상인 함수의 기댓값이 극한에서 불어나지는 않는다고 말합니다.

(7)은 여러 열을 함께 다루는 도구입니다. 상태마다 하나씩, 가산 개의 극한을 동시에 다룰 때 극한들의 급수 표현이 하나의 족으로 이어진다는 것입니다. 번호를 고를 때 늘 "조건을 만족하는 가장 작은 번호"를 쓰기 때문에 가능합니다.

## 증명

:::idea
(1)은 크게 벗어나는 사건들을 서로소인 조각으로 나누어 영 덮개열로 늘어놓는다. (3)은 이웃한 항의 차가 $0$ 이상이라 그 크기의 합이 기댓값의 차로 접힌다는 것이고, (4)는 빠르게 가까워지는 부분열을 가장 작은 번호로 정해 (3)과 같은 급수로 만든다. (5)는 뒤의 흔들림의 상한에, (6)은 뒤의 하한에 (3)을 쓴다.
:::

:::hint
(1)에서 $\sup_M$의 값이 $(\tfrac{1}{2})^k$ 이하인 가장 작은 $m$을 $m_k$라 하자. 수렴하지 않는 $x$는 충분히 큰 모든 $k$에서 $m_k$번째 값으로부터 $\tfrac{1}{k}$ 이상 벗어난다.
:::

:::hint
(5)에서 $W_n = \sup_{j,l \ge n} |Y_j - Y_l|$로 두면 $W_n \le 2Z$이고 $W_n$은 $0$으로 줄어든다. 이 상한은 유한 개의 최댓값이 늘어나는 극한이다.
:::

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 번호를 "기댓값의 (n)"으로, [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호를 "적분의 (n)"으로 인용한다.

**(1)** $D_{k,m,M}$은 유한 개의 유한 시각의 함수로 정해지므로 $\mathcal{C}_{T,S}$의 원소이고(기댓값의 (3)의 (i)), $M$에 대하여 증가한다. 가정에 의해 모든 $M \ge m$에서 $P(D_{k,m,M}) \le (\tfrac{1}{2})^k$인 $m$이 있다. 그 가운데 가장 작은 것을 $m_k$라 하고, 자연수 $n$에 대하여
$$
\begin{aligned}
A_{k,1} &= D_{k,m_k,m_k}, \\
A_{k,n} &= D_{k,m_k,m_k+n-1} \\
&\quad - D_{k,m_k,m_k+n-2} \quad (n \ge 2)
\end{aligned}
$$
로 두자. $k$를 정하면 이들은 서로소이고 처음 $n$개의 합집합은 $D_{k,m_k,m_k+n-1}$이므로 $\sum_{n=1}^{\infty} P(A_{k,n}) \le (\tfrac{1}{2})^k$이다. 합집합 $\bigcup_{n=1}^{\infty} A_{k,n}$을 $D_k$라 하자.

$x$가 끝없이 많은 $k$에서 $D_k$에 들지 않는다고 하자. 그런 $k$에서는 $j \ge m_k$인 모든 $j$에서 $|Y_j(x) - Y_{m_k}(x)| < \tfrac{1}{k}$이므로, $j, l \ge m_k$이면 $|Y_j(x) - Y_l(x)| < \tfrac{2}{k}$이다. $k$를 얼마든지 크게 잡을 수 있으므로 $(Y_n(x))$는 코시 수열이고 수렴한다([[cauchy-iff-convergent|수렴과 코시 수열]]). 따라서 $(Y_n(x))$가 수렴하지 않는 $x$는 어떤 번호 이후의 모든 $k$에서 $D_k$에 든다. 그런 $x$는 끝없이 많은 순서쌍 $(k, n)$에서 $A_{k,n}$에 든다. [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\kappa_1$, $\kappa_2$로 $i$번째 항이 $A_{\kappa_1(i),\kappa_2(i)}$인 집합열을 만들면 총합은 $\sum_{k=1}^{\infty} (\tfrac{1}{2})^k = 1$ 이하이므로, 이것은 수렴하지 않는 $x$ 전체의 집합의 $P$-영 덮개열이다.

**(2)** $\{|Y_j - Y_l| > \varepsilon\}$은 $\mathcal{C}_{T,S}$의 원소이고 $(j, l)$은 가산 개이므로 사건의 (3)의 (i)에 의해 $D_n(\varepsilon)$의 확률이 정해진다. 사건의 (4)의 (iv)를 $n$을 첨자로 하여 쓰면 $(D_n(\varepsilon))_n$의 급수 표현의 족이 있다. $D_n(\varepsilon)$은 $n$에 대하여 감소하고, $x$가 모든 $D_n(\varepsilon)$에 들면 $(Y_n(x))$는 코시 수열이 아니므로 교집합은 $P$-영집합에 든다. 사건의 (4)의 (i)에 의해 $P(D_n(\varepsilon)) \to 0$이다.

거의 확실히 $Y_n \to Y$라 하자. $Y_l(x) \to Y(x)$인 $x$에서 $|Y_n(x) - Y(x)| > \varepsilon$인 것은 정확히, 어떤 자연수 $a$와 $L$이 있어 $l \ge L$인 모든 $l$에서 $|Y_n(x) - Y_l(x)| \ge \varepsilon + \tfrac{1}{a}$일 때이다. $|Y_n(x) - Y_l(x)|$가 $|Y_n(x) - Y(x)|$로 수렴하기 때문이다. 오른쪽 조건은 $\mathcal{C}_{T,S}$의 원소들의 가산 교집합을 $(a, L)$에 걸쳐 가산 합집합한 것이므로 사건의 (3)의 (iii)과 (1)의 (iii)에 의해 $\{|Y_n - Y| > \varepsilon\}$의 확률이 정해진다. 이런 $x$는 $D_n(\varepsilon)$에 들므로 사건의 (2)의 (ii)에서 부등식이 나온다.

**(3)과 (7)의 단조인 경우.** (7)의 상황에서 $k$마다 거의 확실히 모든 $n$에서 $Y_{k,n} \le Y_{k,n+1}$이고, 모든 $n$에서 $\mathbb{E}(Y_{k,n}) \le C_k$라 하자.

$F_{k,1} = Y_{k,0}$, $l \ge 2$이면 $F_{k,l} = Y_{k,l-1} - Y_{k,l-2}$로 두자. 기댓값의 (5)의 (ii)에 의해 $(F_{k,l})$의 급수 표현의 족이 정해진다. $l \ge 2$이면 거의 확실히 $F_{k,l} \ge 0$이므로
$$
\begin{aligned}
&\sum_{l=2}^{L} \lVert F_{k,l} \rVert_1 = \mathbb{E}(Y_{k,L-1}) - \mathbb{E}(Y_{k,0}) \\
&\quad \le C_k - \mathbb{E}(Y_{k,0})
\end{aligned}
$$
이고 $\sum_{l=1}^{\infty} \lVert F_{k,l} \rVert_1 < \infty$이다. 부분합 $\sum_{l=1}^{L} F_{k,l}$은 $Y_{k,L-1}$이므로 기댓값의 (5)의 (iii)에 의해 거의 확실히 모든 $k$에서 $(Y_{k,n}(x))_n$은 수렴하고, 거의 확실히 모든 $k$에서 $Y_{k,n} \to Y_k$이면 $(Y_k)$의 급수 표현의 족이 정해지며 $\mathbb{E}(Y_k) = \lim_{n \to \infty} \mathbb{E}(Y_{k,n})$이다. $Y_{k,n} \le Y_k$가 거의 확실히 성립하므로 $\mathbb{E}(|Y_k - Y_{k,n}|) = \mathbb{E}(Y_k) - \mathbb{E}(Y_{k,n}) \to 0$이다. 부등호를 바꾼 것은 $-Y_{k,n}$에 쓴다. $K$의 원소가 하나이면 (3)이다.

**(4)와 (7)의 평균에서 코시인 경우.** $k \in K$와 자연수 $i$마다 "$j, l \ge n$이면 $\mathbb{E}(|Y_{k,j} - Y_{k,l}|) \le (\tfrac{1}{2})^i$"인 $i$ 이상의 가장 작은 정수 $n$을 $n(k,i)$라 하자. $F_{k,1} = Y_{k,n(k,1)}$, $i \ge 2$이면 $F_{k,i} = Y_{k,n(k,i)} - Y_{k,n(k,i-1)}$로 둔다. $n(k,i-1) \le n(k,i)$이므로 $i \ge 2$이면 $\lVert F_{k,i} \rVert_1 \le (\tfrac{1}{2})^{i-1}$이고 $\sum_{i=1}^{\infty} \lVert F_{k,i} \rVert_1 < \infty$이다. $n(k,i) \ge i$이므로 거의 확실히 모든 $k$에서 $\sum_{i=1}^{\infty} F_{k,i}(x) = \lim_{i \to \infty} Y_{k,n(k,i)}(x) = Y_k(x)$이다. 기댓값의 (5)의 (ii), (iii)에 의해 $(Y_k)$의 급수 표현의 족이 정해진다. 적분의 (6)의 부등식에서 $\mathbb{E}(|Y_k - Y_{k,n(k,i)}|) \le \sum_{r=i+1}^{\infty} (\tfrac{1}{2})^{r-1} = (\tfrac{1}{2})^{i-1}$이고, $n \ge n(k,i)$이면
$$
\mathbb{E}(|Y_k - Y_{k,n}|) \le \bigl(\tfrac{1}{2}\bigr)^{i-1} + \bigl(\tfrac{1}{2}\bigr)^{i}
$$
이다. 따라서 $\mathbb{E}(|Y_k - Y_{k,n}|) \to 0$이고 $|\mathbb{E}(Y_k) - \mathbb{E}(Y_{k,n})| \le \mathbb{E}(|Y_k - Y_{k,n}|)$이다. $K$의 원소가 하나이면 (4)이다.

**(5)와 (7)의 지배되는 경우.** $k$마다 거의 확실히 모든 $n$에서 $|Y_{k,n}| \le Z_k$라 하자. $n \le M$에 대하여
$$
V_{k,n,M} = \max_{n \le j,\, l \le M} |Y_{k,j} - Y_{k,l}|
$$
로 두면, 유한 개의 최댓값이므로 기댓값의 (5)의 (ii)에 의해 $((k,n),M)$에 대한 급수 표현의 족이 정해진다. $V_{k,n,M}$은 $M$에 대하여 증가하고 거의 확실히 $2Z_k$ 이하이므로 $\mathbb{E}(V_{k,n,M}) \le 2\,\mathbb{E}(Z_k)$이다. 단조인 경우를 첨자 $(k, n)$에 쓰면, 거의 확실히 모든 $(k, n)$에서 $V_{k,n,M}(x)$가 $M$이 커질 때 수렴한다. 수렴하면 그 극한을, 아니면 $0$을 $W_{k,n}(x)$라 하면 $(W_{k,n})$의 급수 표현의 족이 정해진다.

$k$를 정하자. 거의 확실히 $(Y_{k,n}(x))_n$은 수렴하므로 코시 수열이고, $W_{k,n}(x) = \sup_{j,l \ge n} |Y_{k,j}(x) - Y_{k,l}(x)|$는 $n$에 대하여 감소하며 $0$으로 수렴한다. $W_{k,n} \ge 0$이므로 부등호를 바꾼 (3)에 의해 $\mathbb{E}(W_{k,n}) \to 0$이다. $j, l \ge n$이면 거의 확실히 $|Y_{k,j} - Y_{k,l}| \le W_{k,n}$이므로 $\mathbb{E}(|Y_{k,j} - Y_{k,l}|) \le \mathbb{E}(W_{k,n})$이고, 평균에서 코시인 경우의 가정이 모든 $k$에서 성립한다. 따라서 그 결론이 성립한다. $K$의 원소가 하나이면 (5)의 (i)이고, (ii)는 $Z$를 값이 $C$인 상수함수로 둔 것이다.

**(6)과 (7)의 나머지 경우.** $k$마다 거의 확실히 모든 $n$에서 $Y_{k,n} \ge 0$이고 $\mathbb{E}(Y_{k,n}) \le C_k$인 $n$이 끝없이 많다고 하자. $n \le M$에 대하여 $J_{k,n,M} = \min_{n \le j \le M} Y_{k,j}$로 두면 $((k,n),M)$에 대한 급수 표현의 족이 정해지고, $M$에 대하여 감소하며 거의 확실히 $0$ 이상이다. 부등호를 바꾼 단조인 경우를 첨자 $(k,n)$에 쓰면 거의 확실히 모든 $(k, n)$에서 $J_{k,n,M}(x)$가 수렴한다. 그 극한(수렴하지 않으면 $0$)을 $I_{k,n}(x)$라 하면 $(I_{k,n})$의 급수 표현의 족이 정해지고 거의 확실히 $I_{k,n}(x) = \inf_{j \ge n} Y_{k,j}(x)$이다. $j \ge n$이면 거의 확실히 $I_{k,n} \le Y_{k,j}$이므로, $n$ 이상이고 $\mathbb{E}(Y_{k,j}) \le C_k$인 $j$를 쓰면 $\mathbb{E}(I_{k,n}) \le C_k$이다. $I_{k,n}$은 $n$에 대하여 증가하고, $(Y_{k,n}(x))_n$이 $Y_k(x)$로 수렴하면 그 뒤의 하한도 $Y_k(x)$로 수렴한다. 단조인 경우에 의해 $(Y_k)$의 급수 표현의 족이 정해지고 $\mathbb{E}(Y_k) = \lim_{n \to \infty} \mathbb{E}(I_{k,n}) \le C_k$이다. $K$의 원소가 하나이면 (6)이다.
:::

## 예시와 반례

:::example[이진 숫자로 만든 수]
공정한 동전을 끝없이 던지는 공간에서 $Y_n(x) = \sum_{i=1}^{n} (\tfrac{1}{2})^i x(i)$로 둡니다. $Y_n \le Y_{n+1}$이고 $\mathbb{E}(Y_n) = \tfrac{1}{2}(1 - (\tfrac{1}{2})^n) \le \tfrac{1}{2}$이므로 (3)에 의해 극한 $Y(x) = \sum_{i=1}^{\infty} (\tfrac{1}{2})^i x(i)$의 기댓값은 $\tfrac{1}{2}$입니다. 여기서는 모든 $x$에서 수렴합니다.
:::

:::counterexample[두 배씩 거는 내기]
같은 공간에서 처음 $n$번이 모두 앞면이면 $Y_n(x) = 2^n$, 아니면 $0$이라 합시다. $\mathbb{E}(Y_n) = 2^n (\tfrac{1}{2})^n = 1$입니다. 언젠가 뒷면이 나오면 그 뒤로 $Y_n(x) = 0$이므로 거의 확실히 $Y_n \to 0$입니다. 기댓값의 극한은 $1$이고 극한의 기댓값은 $0$입니다. (6)의 부등식은 성립하지만 등호는 성립하지 않고, (5)의 (i)의 $Z$는 없습니다.
:::

:::counterexample[평균은 0으로 가지만 수렴하지 않는 열]
(4)에서 거의 확실한 수렴을 빼면 $Y_n \to Y$가 따라 나오지 않습니다. 같은 공간에서 길이 $m$인 낱말 $2^m$개를 차례로 늘어놓고 $0 \le r < 2^m$일 때 $Y_{2^m + r}$을 "처음 $m$번의 결과가 $r + 1$번째 낱말이다"의 지시함수라 합시다($Y_0 = 0$). $\mathbb{E}(Y_{2^m + r}) = (\tfrac{1}{2})^m$은 $0$으로 가므로 평균에서 코시입니다. 그러나 어느 $x$에서나 $m \ge 1$마다 값 $1$이 한 번, $0$이 적어도 한 번 나오므로 $(Y_n(x))$는 수렴하지 않습니다.
:::

## 확인 질문

:::check[(1)의 조건을 "모든 $k$에서 $P(|Y_{m+1} - Y_m| \ge \tfrac{1}{k})$이 $0$으로 간다"로 바꾸면 결론이 성립하는가?]
성립하지 않습니다. 값이 모두 상수인 $Y_n = \sum_{i=1}^{n} \tfrac{1}{i}$에서는 $|Y_{m+1} - Y_m| = \tfrac{1}{m+1}$이므로 새 조건이 성립하지만 $Y_n$은 한없이 커집니다([[harmonic-series-diverges|조화급수의 발산]]의 (3)). 한 걸음의 차이가 아니라 $m$ 뒤의 모든 차이를 함께 보아야 합니다.
:::

:::check[두 배씩 거는 내기에서 (3)을 쓸 수 없는 까닭은?]
$Y_n$이 단조가 아니기 때문입니다. 앞면이 이어지는 동안 커지다가 뒷면이 나오면 $0$으로 떨어집니다. $\mathbb{E}(Y_n) \le 1$이라는 가정만으로는 기댓값의 극한이 극한의 기댓값과 같아지지 않습니다.
:::
