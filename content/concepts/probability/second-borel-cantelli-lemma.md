---
title: 둘째 보렐–칸텔리 보조정리
title_en: "The Second Borel–Cantelli Lemma"
aliases: ["보렐-칸텔리 둘째 보조정리", "쌍마다 독립인 사건의 보렐–칸텔리", "second Borel-Cantelli lemma", "Borel-Cantelli lemma for pairwise independent events"]
kind: theorem
field: probability
msc: ["60F20", "60F15", "60A10"]
level: grad
summary: "쌍마다 독립인 사건의 열에서 확률의 합이 무한이면 거의 확실히 끝없이 많은 사건이 일어난다는 것을 체비쇼프 부등식으로 증명한다. 처음 n개 가운데 일어난 사건의 개수를 그 기댓값으로 나눈 것이 1로 확률수렴한다는 것도 함께 얻고, 첫째 보조정리와 합쳐 확률이 0이나 1뿐이라는 것을 보인다."
requires: [probability-space, independence-of-sigma-algebras, expectation-of-independent-products, borel-cantelli-lemma, sequence-of-sets, measure, series-in-extended-nonnegative-reals, extended-nonnegative-reals, finite-sum-of-reals, indicator-function, archimedean-property]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5.3절 Lemma 5.24 (p.45–46), 5.3.1–5.3.2 (p.46–47)"
    checked: original
    note: "출처의 (ii)는 독립인 사건열에서 여사건의 교집합의 확률을 곱으로 계산해 증명한다. 이 항목은 쌍마다 독립만 가정하므로 그 계산을 쓰지 않고, 일어난 사건의 개수의 분산을 어림한다. 예시 '확률이 1/n 인 사건열과 1/n² 인 사건열'은 출처 5.3.2(p.46–47)와 같은 발상이다. 출처는 지수분포를 따르는 독립인 열에서 확률이 1/n 인 사건열과 1/n^{1+ε} 인 사건열을 견준다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.6절 Lemma 6.6.1 (p.91–92); Exercise 6.6 (p.103)"
    checked: original
    note: "출처는 독립인 사건열에서 1 − x ≤ e^{−x} 로 증명한다. 가정과 증명이 이 항목과 다르다. Exercise 6.6 의 (b)는 값이 0 과 1 인 독립인 열이 거의 확실히 0 으로 수렴하는 것과 확률의 합이 유한한 것이 같음을 보이라는 문제로, (4)와 같은 갈림이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/BorelCantelli.lean:69"
    checked: original
    note: "이 판의 가정은 사건열의 독립(iIndepSet)이고, 조건부 기댓값을 쓴 보조정리에서 끌어낸다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 사건, 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 사건의 쌍마다 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 사건열의 상극한 $\limsup_{n \to \infty} A_n$은 [[sequence-of-sets|집합열]]의 것으로, 끝없이 많은 $n$에서 $\omega \in A_n$인 $\omega$ 전체이다. $[0, \infty]$에서의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. 아래에서 $(A_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$의 쌍마다 독립인 사건열이고, 자연수 $n$마다
$$
N_n = \sum_{i=1}^{n} \chi_{A_i}, \qquad m_n = \sum_{i=1}^{n} P(A_i)
$$
로 둔다. $N_n(\omega)$는 $\omega \in A_i$인 $i \le n$의 개수이다.

다음이 성립한다.

1. (개수의 분산) $\mathbb{E}(N_n) = m_n$이고 $\operatorname{Var}(N_n) \le m_n$이다. $m_n > 0$이고 $\delta > 0$이면
   $$
   P(|N_n - m_n| \ge \delta m_n) \le \frac{1}{\delta^2 m_n}
   $$
   이다.
2. (개수의 크기) $\sum_{n=1}^{\infty} P(A_n) = \infty$이면 $N_n/m_n$은 $1$로 확률수렴한다. 여기서 $m_n = 0$인 유한 개의 $n$에서는 $N_n/m_n$을 $0$으로 읽는다.
3. (둘째 보조정리) $\sum_{n=1}^{\infty} P(A_n) = \infty$이면 $P\bigl(\limsup_{n \to \infty} A_n\bigr) = 1$이다.
4. (둘로 갈린다) $P\bigl(\limsup_{n \to \infty} A_n\bigr)$는 $\sum_{n=1}^{\infty} P(A_n) < \infty$이면 $0$이고, 그 합이 $\infty$이면 $1$이다.
:::

:::english
Let $(A_n)$ be a pairwise independent sequence of events in a probability space $(\Omega, \mathcal{F}, P)$, and put $N_n = \sum_{i=1}^{n} \chi_{A_i}$ and $m_n = \sum_{i=1}^{n} P(A_i)$. So $N_n(\omega)$ is the number of $i \le n$ with $\omega \in A_i$, and $\limsup_{n \to \infty} A_n$ is the set of $\omega$ lying in $A_n$ for infinitely many $n$.

1. $\mathbb{E}(N_n) = m_n$ and $\operatorname{Var}(N_n) \le m_n$. If $m_n > 0$ and $\delta > 0$, then $P(|N_n - m_n| \ge \delta m_n) \le 1/(\delta^2 m_n)$.
2. If $\sum_{n=1}^{\infty} P(A_n) = \infty$, then $N_n/m_n$ converges to $1$ in probability; for the finitely many $n$ with $m_n = 0$ we read $N_n/m_n$ as $0$.
3. If $\sum_{n=1}^{\infty} P(A_n) = \infty$, then $P\bigl(\limsup_{n \to \infty} A_n\bigr) = 1$.
4. $P\bigl(\limsup_{n \to \infty} A_n\bigr)$ is $0$ if $\sum_{n=1}^{\infty} P(A_n) < \infty$ and $1$ if the sum is $\infty$.
:::

## 직관

확률이 $1/n$인 사건이 $n$째 시각에 일어날 수 있다고 합시다. 뒤로 갈수록 드물지만 확률을 모두 더하면 끝이 없습니다. 첫째 보렐–칸텔리 보조정리는 합이 유한하면 사건이 거의 확실히 유한 번만 일어난다고 말합니다. 합이 무한이라는 것만으로는 사건이 끝없이 일어난다고 말할 수 없습니다. 모든 사건이 같은 동전 하나에 매여 있으면, 그 동전이 뒷면일 때 한 번도 일어나지 않기 때문입니다.

쌍마다 독립이면 처음 $n$개 가운데 일어난 개수의 흩어짐이 평균에 비해 작습니다. 평균이 $m_n$일 때 표준편차는 $\sqrt{m_n}$을 넘지 않습니다. 해마다 조금씩이라도 꾸준히 쌓이는 저금통이라면 언젠가 정해 둔 액수를 넘기듯이, 평균이 끝없이 커지면 개수도 어떤 정해진 수에 머물 수 없습니다.

## 증명

:::idea
쌍마다 독립이면 개수 $N_n$의 분산이 기댓값 이하이다. 체비쇼프 부등식에 의해 $N_n$이 $m_n$의 절반 아래로 내려갈 확률은 $4/m_n$을 넘지 않는다. 끝까지 $K$번 이하로만 일어나는 사건은 모든 $n$에서 이 사건에 들어가므로 확률이 $0$이다.
:::

:::hint
$\operatorname{Cov}(\chi_A, \chi_B) = P(A \cap B) - P(A)\,P(B)$이다.
:::

:::hint
$\limsup_{n \to \infty} A_n$의 여집합은 "모든 $n$에서 $N_n \le K$"인 사건을 $K$에 대하여 합친 것이다.
:::

:::proof
**(1)** 기댓값은 $\mathbb{E}(\chi_{A_i}) = P(A_i)$에서 나온다. $i \ne j$이면 $\chi_{A_i}\chi_{A_j} = \chi_{A_i \cap A_j}$이고 $A_i$, $A_j$가 독립이므로 $\operatorname{Cov}(\chi_{A_i}, \chi_{A_j}) = 0$이다. $\chi_{A_i}^2 = \chi_{A_i}$이므로 $\operatorname{Var}(\chi_{A_i}) = P(A_i) - P(A_i)^2 \le P(A_i)$이다. [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (4)의 (ii)에 의해 $\operatorname{Var}(N_n) \le m_n$이다. [[probability-space|확률공간과 확률변수]]의 (5)의 (iv)에 $\varepsilon = \delta m_n$을 넣으면
$$
\delta^2m_n^2\,P(|N_n - m_n| \ge \delta m_n) \le m_n
$$
이다.

**(2)** $(m_n)$은 단조증가이고 위로 유계가 아니므로 어떤 번호부터 $m_n > 0$이고 $1/m_n$은 $0$으로 수렴한다. 그런 $n$에서 $|N_n/m_n - 1| > \delta$의 확률은 (1)에 의해 $1/(\delta^2m_n)$ 이하이다.

**(3)** 자연수 $K$에 대하여 $E_K$를 모든 $n$에서 $N_n(\omega) \le K$인 $\omega$ 전체라 하자. $\{N_n \le K\}$들의 교집합이므로 사건이다. $m_n \ge 2K$이면 $E_K$에서 $m_n - N_n \ge m_n/2$이므로 (1)에 $\delta = 1/2$을 넣어
$$
P(E_K) \le \frac{4}{m_n}
$$
를 얻는다. $m_n$은 얼마든지 크므로 $P(E_K) = 0$이다. $\omega$가 유한 개의 $A_n$에만 드는 것은 정확히 어떤 $K$에서 $\omega \in E_K$일 때이다. 곧 $\limsup_{n \to \infty} A_n$의 여집합은 $\bigcup_{K=1}^{\infty} E_K$이고, 그 확률은 $0$이다.

**(4)** 합이 유한한 경우는 [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)의 (i)이고, 나머지는 (3)이다.
:::

## 예시와 반례

:::example[확률이 1/n 인 사건열과 1/n² 인 사건열]
쌍마다 독립이고 $P(A_n) = 1/n$인 사건열이 있는 확률공간이 주어졌다고 합시다. 조화급수의 합이 무한이므로 거의 확실히 끝없이 많은 $A_n$이 일어납니다. $P(A_n) = 1/n^2$인 사건열이라면 합이 유한하므로 거의 확실히 유한 개만 일어납니다. 두 경우 모두 $n$이 커질 때 $P(A_n)$은 $0$으로 수렴하므로, 각 확률이 작아진다는 것만으로는 둘을 가를 수 없습니다.
:::

:::counterexample[모든 사건이 같은 동전 하나에 매여 있을 때]
동전 하나를 던지는 확률공간에서 앞면이 나오는 사건을 $A$라 하고 모든 $n$에서 $A_n = A$라 합시다. 확률의 합은 $\infty$이지만 $\limsup_{n \to \infty} A_n = A$의 확률은 $1/2$입니다. $P(A \cap A) \ne P(A)^2$이므로 쌍마다 독립이 아닙니다.
:::

:::counterexample[합이 무한인데 상극한이 공집합인 줄어드는 사건열]
$\Omega = \mathbb{N}$, $P(\{k\}) = 1/(k(k+1))$이라 하고 $A_n = \{k : k \ge n\}$이라 합시다. $1/(k(k+1)) = 1/k - 1/(k+1)$이므로 $P(A_n) = 1/n$이고 합은 $\infty$입니다. 그러나 어떤 $k$도 $n > k$인 $A_n$에는 들지 않으므로 $\limsup_{n \to \infty} A_n = \emptyset$입니다. $2 \le n$이면 $P(A_n \cap A_{n+1}) = 1/(n+1)$이 곱 $1/(n(n+1))$보다 크므로 쌍마다 독립이 아닙니다.
:::

## 확인 질문

:::check[$(A_n)$이 쌍마다 독립이고 $P\bigl(\limsup_{n \to \infty} A_n\bigr) > 0$이면 확률의 합은 어떠한가?]
$\infty$입니다. 합이 유한하면 (4)에 의해 이 확률이 $0$이기 때문입니다. 그러면 다시 (4)에 의해 이 확률은 $1$입니다.
:::

:::check[(3)의 증명에서 $K$를 정한 뒤 $n$을 크게 잡는 차례가 왜 중요한가?]
$m_n \ge 2K$인 $n$을 골라야 $N_n \le K$가 평균에서 절반 이상 떨어진 일이 되기 때문입니다. $E_K$는 모든 $n$에 관한 조건이라 $n$에 따라 바뀌지 않으므로, 그런 $n$을 계속 키워 $P(E_K)$의 어림을 $0$까지 줄일 수 있습니다.
:::
