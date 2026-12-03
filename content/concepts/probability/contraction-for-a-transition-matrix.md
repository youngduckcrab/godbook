---
title: 전이행렬의 수축 보조정리
title_en: Contraction Lemma for a Transition Matrix
aliases: [수축 보조정리, 최댓값과 최솟값의 차의 수축, contraction lemma, averaging lemma]
kind: lemma
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 전이행렬 P 의 모든 성분이 0 이상인 실수 d 이상이면, r × 1 행렬 y 에 P 를 곱한 Py 의 각 성분은 y 의 최솟값에 d(M − m) 을 더한 값과 최댓값에서 d(M − m) 을 뺀 값 사이에 있고(M, m 은 y 의 최댓값과 최솟값), 따라서 Py 의 최댓값과 최솟값의 차는 y 의 그 차의 1 − 2d 배 이하라는 것, 그리고 rd ≤ 1 이라는 것을 증명한다.
requires: [finite-set, number-of-elements-is-unique, upper-bound-and-supremum, maximum-of-finite-set, finite-sum-of-vectors, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, matrix, matrix-product, stochastic-matrix]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.4절 Fundamental Limit Theorem for Regular Chains, Lemma 11.1 과 그 증명 (p.448), Theorem 11.13 의 증명 (p.449); 11.3절 Example 11.16 (p.433), Theorem 11.7 뒤 문단 (p.434), 연습문제 1 (p.442)
    checked: original
    note: "출처의 Lemma 11.1(p.448)은 성분에 0 이 없는 r × r 전이행렬 P 와 그 가장 작은 성분 d, 열벡터 y 의 가장 큰 성분 M₀ 과 가장 작은 성분 m₀, Py 의 가장 큰 성분 M₁ 과 가장 작은 성분 m₁ 에 대해 M₁ − m₁ ≤ (1 − 2d)(M₀ − m₀) 을 진술한다. 이 항목은 d 를 가장 작은 성분으로 두지 않고 '모든 성분이 d 이상인 0 이상의 실수' 로 두었다. 그래서 d = 0 도 허락하고 성분에 0 이 있는 전이행렬에도 쓸 수 있다. 출처의 증명은 가장 큰 가중평균이 'all but one of the entries of y have value M₀ and one entry has value m₀, and this one small entry is weighted by the smallest possible weight, namely d' 일 때 나온다고 말하고 그 값 dm₀ + (1 − d)M₀ 을 적는다. 그런 y 가 가장 크다는 것은 증명하지 않는다. 이 항목의 (1)은 그 두 어림을 모든 y 에 대해 증명한 것이고, 증명은 M₀ − (Py)ᵢ 를 0 이상인 항의 합으로 쓰고 m₀ 의 자리의 한 항만 남기는 방법으로 했다. (3)의 r ≥ 2 이면 1 − 2d ≥ 0 이라는 것은 출처가 Theorem 11.13 의 증명(p.449)에서 'Since r ≥ 2, we must have d ≤ 1/2' 라고만 적는 것을 rd ≤ 1 로 증명한 것이다. Theorem 11.7 뒤 문단(p.434)은 'Py replaces y by averages of its components' 라고 하고 3 × 3 행렬의 예로 최댓값이 3 에서 2 로 줄고 최솟값이 1 에서 3/2 로 는다는 것을 보인다. 예시 '성분이 모두 1/5 이상인 세 상태' 는 그 예와 같은 발상이다(행렬과 y 가 다르다). 반례 '두 상태를 맞바꾸는 행렬에서 차가 줄지 않는 예' 의 행렬은 11.3절 Example 11.16(p.433)의 행렬이다. 확인 질문 '모든 성분이 1/2 인 2 × 2 전이행렬에서 (2)는 무엇을 말하는가?' 의 행렬은 11.3절 연습문제 1(p.442)의 (a) 의 행렬이다. 확인 질문 'r = 1 이면 d 는 얼마까지 잡을 수 있고, (2)는 여전히 참인가?' 의 경우를 Theorem 11.13 의 증명(p.448)은 'We assume that r > 1, since otherwise the theorem is trivial' 이라 하여 따로 다루지 않는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 수축 보조정리의 (3)(r ≥ 2 에서 1 − 2d ≥ 0)과 note 의 출처 주장(Grinstead 11.4절 연습문제 5)을 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, $r \times 1$ 행렬 $y$의 성분 $y_k$와 곱 $Py$의 성분 $(Py)_i$도 그 항목의 줄여 쓴 성분이다. 실수의 공집합이 아닌 유한 부분집합의 최댓값 $\max$와 최솟값 $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

$r$이 자연수이고 $P$가 $r \times r$ 전이행렬, $d$가 $0$ 이상인 실수이며 모든 $i, j \in \{1, \dots, r\}$에서 $p_{i,j} \ge d$라 하자. $y$가 $r \times 1$ 행렬일 때
$$
\begin{aligned}
M_0 &= \max\{y_1, \dots, y_r\}, \\
m_0 &= \min\{y_1, \dots, y_r\}, \\
M_1 &= \max\{(Py)_1, \dots, (Py)_r\}, \\
m_1 &= \min\{(Py)_1, \dots, (Py)_r\}
\end{aligned}
$$
으로 둔다(확률벡터와 전이행렬의 (5)에 의해 네 집합은 공집합이 아닌 유한집합이다). 다음이 성립한다.

1. (한 성분의 어림) 모든 $i \in \{1, \dots, r\}$에서
   $$
   \begin{aligned}
   &m_0 + d(M_0 - m_0) \\
   &\quad \le (Py)_i \\
   &\quad \le M_0 - d(M_0 - m_0)
   \end{aligned}
   $$
   이다.
2. (차의 수축) $M_1 - m_1 \le (1 - 2d)(M_0 - m_0)$이다.
3. ($d$의 크기) $rd \le 1$이다. 따라서 $r \ge 2$이면 $0 \le 1 - 2d \le 1$이고, 여기에 $d > 0$이면 $1 - 2d < 1$이다.
:::

:::english
Transition matrices are as in the entry on probability vectors and transition matrices, and the entries $y_k$ of an $r \times 1$ matrix $y$ and the entries $(Py)_i$ of the product $Py$ are the abbreviated entries of that entry. The maximum $\max$ and minimum $\min$ of a nonempty finite set of real numbers are as in the entry on the maximum and minimum of a finite set.

Let $r$ be a natural number, $P$ an $r \times r$ transition matrix, and $d$ a real number with $d \ge 0$ such that $p_{i,j} \ge d$ for all $i, j \in \{1, \dots, r\}$. For an $r \times 1$ matrix $y$ put
$$
\begin{aligned}
M_0 &= \max\{y_1, \dots, y_r\}, \\
m_0 &= \min\{y_1, \dots, y_r\}, \\
M_1 &= \max\{(Py)_1, \dots, (Py)_r\}, \\
m_1 &= \min\{(Py)_1, \dots, (Py)_r\}
\end{aligned}
$$
(by (5) of the entry on probability vectors and transition matrices, the four sets are nonempty finite sets). Then:

1. (Bounds on each entry) For every $i \in \{1, \dots, r\}$,
   $$
   \begin{aligned}
   &m_0 + d(M_0 - m_0) \\
   &\quad \le (Py)_i \\
   &\quad \le M_0 - d(M_0 - m_0).
   \end{aligned}
   $$
2. (The spread contracts) $M_1 - m_1 \le (1 - 2d)(M_0 - m_0)$.
3. (Size of $d$) $rd \le 1$. Hence if $r \ge 2$, then $0 \le 1 - 2d \le 1$, and if moreover $d > 0$, then $1 - 2d < 1$.
:::

## 직관

$(Py)_i$는 $y_1, \dots, y_r$을 $i$번째 행의 성분을 무게로 하여 평균한 값입니다. 모든 무게가 $d$ 이상이면 가장 작은 값 $m_0$에도 적어도 $d$만큼의 무게가 실리므로, 평균은 가장 큰 값 $M_0$에서 적어도 $d(M_0 - m_0)$만큼 떨어집니다. 같은 이유로 가장 작은 값에서도 적어도 그만큼 떨어집니다((1)). 그래서 평균한 뒤의 값들은 양 끝에서 $d(M_0 - m_0)$씩 깎인 범위에 모이고, 범위의 폭은 $1 - 2d$배 이하로 줄어듭니다((2)).

$d = 0$이면 (1)은 [[stochastic-matrix|확률벡터와 전이행렬]]의 (5), 곧 평균이 최솟값과 최댓값 사이에 있다는 것과 같고 폭이 줄어든다는 보장은 없습니다(아래 반례). 모든 성분이 양수인 행렬에서 $d$를 가장 작은 성분으로 잡으면 $d > 0$이고, 상태가 둘 이상이면 $1 - 2d$는 $0$ 이상 $1$ 미만이므로((3)) 이 곱을 거듭할 때마다 폭이 일정한 비율 이하로 줄어듭니다.

## 증명

:::idea
$M_0 - (Py)_i$를 항이 $p_{i,k}(M_0 - y_k) \ge 0$인 합으로 쓰고, $y_k = m_0$인 자리의 항 하나만 남겨 아래에서 누른다. 아래쪽 어림도 같은 방법이다. (2)는 (1)의 두 어림을 빼서 얻는다.
:::

:::hint
행의 합이 $1$이므로 $M_0 = p_{i,1} M_0 + \cdots + p_{i,r} M_0$입니다.
:::

:::hint
$0$ 이상인 항의 합은 그 가운데 한 항 이상입니다. 남길 항은 $y_k$가 가장 작은 자리의 것입니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 번호로 인용한다. $A = \{1, \dots, r\}$로 두면, 길이 $r$인 실수의 열의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 $A$ 위의 합과 같다. 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)에 의해 $(Py)_i = p_{i,1} y_1 + \cdots + p_{i,r} y_r = \sum_{k \in A} p_{i,k} y_k$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 정의에 의해 모든 $i$, $k$에서 $p_{i,k} \ge 0$이고 $\sum_{k \in A} p_{i,k} = 1$이다.

**준비.** 확률벡터와 전이행렬의 (5)의 증명 첫 문단과 같이, $\{y_1, \dots, y_r\}$은 $k$에서의 값이 $y_k$인 함수 $\{1, \dots, r\} \to \mathbb{R}$의 상이다. [[upper-bound-and-supremum|상계와 상한]]의 정의에 의해 최댓값 $M_0$과 최솟값 $m_0$은 이 집합의 원소이므로 $y_{k_1} = M_0$인 $k_1 \in A$와 $y_{k_0} = m_0$인 $k_0 \in A$가 있다. 또 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (5)에 의해 모든 $k$에서 $m_0 \le y_k \le M_0$이고, 그 (1)에 의해 $m_0 \le M_0$, 곧 $M_0 - m_0 \ge 0$이다(순서의 성질 (3)의 (i)).

**(1)의 증명.** $i$를 고정하고 $f(k) = p_{i,k}(M_0 - y_k)$로 둔다. $p_{i,k} \ge 0$이고 $M_0 - y_k \ge 0$이므로 순서의 성질 (4)의 (iv)에 의해 모든 $k$에서 $f(k) \ge 0$이다. 유한집합 위의 합의 (4)의 (i)과 분배법칙 (K8)에 의해
$$
\begin{aligned}
\sum_{k \in A} f(k) &= M_0 \sum_{k \in A} p_{i,k} - \sum_{k \in A} p_{i,k} y_k \\
&= M_0 - (Py)_i
\end{aligned}
$$
이다. $E = \{k_0\}$로 두면 $A - E$의 모든 원소에서 $f \ge 0$이므로 그 (5)의 (iii)과 (1)의 (iii)에 의해
$$
f(k_0) = \sum_{k \in E} f(k) \le \sum_{k \in A} f(k)
$$
이다. 왼쪽은 $p_{i,k_0}(M_0 - m_0)$이고, $p_{i,k_0} \ge d$와 $M_0 - m_0 \ge 0$에서 순서의 성질 (4)의 (iii)에 의해 $d(M_0 - m_0) \le p_{i,k_0}(M_0 - m_0)$이다. 둘을 이으면(순서의 성질 (1)의 (v)) $d(M_0 - m_0) \le M_0 - (Py)_i$이고, 순서의 성질 (2)의 (ii)로 양변에 $(Py)_i - d(M_0 - m_0)$을 더하면 $(Py)_i \le M_0 - d(M_0 - m_0)$이다.

아래쪽도 같은 방법으로 보인다. $g(k) = p_{i,k}(y_k - m_0)$는 모든 $k$에서 $0$ 이상이고, $\sum_{k \in A} g(k) = (Py)_i - m_0$이다. $E = \{k_1\}$로 두면 $g(k_1) = p_{i,k_1}(M_0 - m_0) \ge d(M_0 - m_0)$이고 $g(k_1) \le \sum_{k \in A} g(k)$이므로 $d(M_0 - m_0) \le (Py)_i - m_0$, 곧 $m_0 + d(M_0 - m_0) \le (Py)_i$이다.

**(2)의 증명.** (1)에 의해 집합 $\{(Py)_1, \dots, (Py)_r\}$의 모든 원소가 $M_0 - d(M_0 - m_0)$ 이하이고 $m_0 + d(M_0 - m_0)$ 이상이다. 유한집합의 최댓값과 최솟값의 (5)에 의해 $M_1 \le M_0 - d(M_0 - m_0)$이고 $m_0 + d(M_0 - m_0) \le m_1$이다. 순서의 성질 (3)의 (iii)에 의해 뒤의 부등식에서 $-m_1 \le -\bigl(m_0 + d(M_0 - m_0)\bigr)$이고, (2)의 (iii)으로 이것을 앞의 부등식과 더하면
$$
\begin{aligned}
M_1 - m_1 &\le M_0 - d(M_0 - m_0) \\
&\qquad - m_0 - d(M_0 - m_0) \\
&= (1 - 2d)(M_0 - m_0)
\end{aligned}
$$
이다. 마지막 등호는 분배법칙 (K8)이다.

**(3)의 증명.** 첫째 행에서 모든 $k$에 $p_{1,k} \ge d$이므로 유한집합 위의 합의 (4)의 (ii)와 (iv)에 의해 $1 = \sum_{k \in A} p_{1,k} \ge \sum_{k \in A} d = |A| \, d = rd$이다. 여기서 $|A| = r$은 [[finite-set|유한집합]]의 (F2)이다.

$r \ge 2$라 하자. $d \ge 0$이고 $2 \le r$이므로 순서의 성질 (4)의 (iii)에 의해 $2d \le rd \le 1$이고, 순서의 성질 (3)의 (i)에 의해 $0 \le 1 - 2d$이다. $d \ge 0$이므로 $2d = d + d \ge 0$이고(순서의 성질 (2)의 (iii)), $1 - 2d \le 1$이다. $d > 0$이면 같은 방법으로 $2d > 0$이고 $1 - 2d < 1$이다.
:::

## 예시와 반례

:::example[성분이 모두 1/5 이상인 세 상태]
$$
P = \begin{pmatrix} \tfrac{2}{5} & \tfrac{2}{5} & \tfrac{1}{5} \\ \tfrac{1}{5} & \tfrac{3}{5} & \tfrac{1}{5} \\ \tfrac{1}{5} & \tfrac{1}{5} & \tfrac{3}{5} \end{pmatrix},
\qquad
y = \begin{pmatrix} 0 \\ 5 \\ 10 \end{pmatrix}
$$
으로 두면 $P$는 전이행렬이고 모든 성분이 $d = \tfrac{1}{5}$ 이상입니다. $M_0 = 10$, $m_0 = 0$입니다. 곱의 공식으로
$$
Py = \begin{pmatrix} 0 + 2 + 2 \\ 0 + 3 + 2 \\ 0 + 1 + 6 \end{pmatrix} = \begin{pmatrix} 4 \\ 5 \\ 7 \end{pmatrix}
$$
이므로 $M_1 = 7$, $m_1 = 4$입니다. (1)의 어림은 $0 + \tfrac{1}{5} \cdot 10 = 2 \le (Py)_i \le 10 - 2 = 8$이고 세 성분이 모두 그 안에 있습니다. (2)의 어림은 $M_1 - m_1 = 3 \le \tfrac{3}{5} \cdot 10 = 6$입니다.
:::

:::counterexample[두 상태를 맞바꾸는 행렬에서 차가 줄지 않는 예]
$P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 성분에는 $0$이 있으므로 쓸 수 있는 $d$는 $0$뿐입니다. $y = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$이면 $Py = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이므로 $M_1 - m_1 = 1 = M_0 - m_0$이고, 차는 전혀 줄지 않습니다. (2)는 $1 \le 1 \cdot 1$이라는 참인 부등식이 될 뿐입니다. 이 $P$를 거듭 곱해도 $P^n y$는 $y$와 $Py$를 번갈아 가므로 차는 늘 $1$입니다.
:::

## 확인 질문

:::check[모든 성분이 1/2 인 2 × 2 전이행렬에서 (2)는 무엇을 말하는가?]
$r = 2$이고 $d = \tfrac{1}{2}$로 잡을 수 있으므로 $1 - 2d = 0$이고, (2)는 $M_1 - m_1 \le 0$, 곧 $Py$의 두 성분이 같다는 것입니다. 실제로 $(Py)_1 = (Py)_2 = \tfrac{y_1 + y_2}{2}$입니다. (3)에 의해 $r = 2$에서 $d$는 $\tfrac{1}{2}$보다 클 수 없으므로 이것이 가장 강한 경우입니다.
:::

:::check[r = 1 이면 d 는 얼마까지 잡을 수 있고, (2)는 여전히 참인가?]
$r = 1$이면 [[stochastic-matrix|확률벡터와 전이행렬]]의 (6)에 의해 $P = I_1$이므로 $d$는 $1$까지 잡을 수 있고, 그러면 $1 - 2d = -1$로 음수입니다. 그래도 $y$의 성분이 하나뿐이므로 $M_0 = m_0$, $M_1 = m_1$이고, (2)는 $0 \le (-1) \cdot 0$이라는 참인 부등식입니다. (3)의 "$0 \le 1 - 2d$"가 $r \ge 2$를 가정하는 까닭이 이것입니다.
:::
