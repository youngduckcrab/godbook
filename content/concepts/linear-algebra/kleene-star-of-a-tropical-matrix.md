---
title: 클레이니 별과 최단 경로
title_en: Kleene Star and Shortest Paths
aliases: [클레이니 별, 최단 경로 행렬, 열대 일차방정식, Kleene star of a matrix, shortest path matrix, min-plus linear equation]
kind: theorem
field: linear-algebra
msc: ["15A80", "05C12", "90C35"]
level: undergrad
summary: 모든 순환의 무게가 0 이상이면 단위행렬부터 n − 1 제곱까지의 열대 합이 모든 걸음의 무게의 최솟값을 준다. 이 행렬은 열대 곱으로 멱등이고 열대 일차방정식의 가장 큰 해를 준다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, mathematical-induction, tropical-semiring, tropical-matrix, tropical-matrix-powers-and-walks]
proof: full
sources:
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.1절 Min-plus spectral theorem, 식 (3) 뒤의 클레이니 별의 정의와 Proposition 2.2, p.5, Proposition 2.6 의 증명, p.6"
    checked: original
    note: "출처는 모든 거듭제곱의 하한으로 A* 를 정하고, 최소 순환 평균이 0 이상이면 A* 가 n − 1 제곱까지의 합과 같다는 것을 책 [BCOQ92, Th. 3.20] 을 가리키며 적는다. A* 의 성분이 모두 −∞ 보다 큰 것이 최소 순환 평균이 0 이상인 것과 같다고도 적으며, (4)가 그 한쪽에 해당한다. (1)처럼 A* 의 성분을 무게가 가장 작은 경로로 읽는 것은 Proposition 2.6 의 증명에 나온다. 이 항목은 순환의 무게가 0 이상일 때만 n − 1 제곱까지의 합으로 A* 를 정하고 (1)에서 두 정의가 같다는 것을 증명한다. (3)의 가장 큰 해와 유일성의 증명은 이 사이트에서 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ [[tropical-matrix|열대 행렬]]이다. 걸음의 무게와 순환은 [[tropical-matrix-powers-and-walks|열대 거듭제곱과 걸음의 무게]]의 것이다.

**클레이니 별.** $\mathsf{D}(A)$의 모든 순환의 무게가 $0$ 이상일 때(순환이 없어도 된다)
$$
A^* = E_n \oplus A \oplus \cdots \oplus A^{\odot (n-1)}
$$
을 $A$의 **클레이니 별**(Kleene star)이라 한다. $n = 1$이면 $A^* = E_1$이다.

(1)–(3)에서는 모든 순환의 무게가 $0$ 이상이라 하고, $i, j, k \in \{1, \dots, n\}$이다.

1. (최단 경로) $i$에서 $j$로 가는 걸음이 있으면 $(A^*)_{ij}$는 $i$에서 $j$로 가는 모든 걸음의 무게 가운데 가장 작은 것이고, 없으면 $\infty$이다. 특히 모든 정수 $l \ge 0$에서 $A^* \le A^{\odot l}$이다.
2. (계산)
   - (i) $(A^*)_{ii} = 0$이고 $A^* \le A$이다.
   - (ii) $(A^*)_{ij} \le (A^*)_{ik} + (A^*)_{kj}$이고 $A^* \odot A^* = A^*$이다.
   - (iii) $A^* = E_n \oplus (A \odot A^*) = E_n \oplus (A^* \odot A)$이다.
3. (열대 일차방정식) $b \in \mathbb{R}_\infty^n$이고 $x = A^* \odot b$라 하자.
   - (i) $x = (A \odot x) \oplus b$이고, $y = (A \odot y) \oplus b$인 모든 $y \in \mathbb{R}_\infty^n$에서 $y \le x$이다.
   - (ii) 모든 순환의 무게가 양수이면, $y = (A \odot y) \oplus b$인 $y \in \mathbb{R}^n$은 $x$뿐이다.
4. (무게가 음수인 순환) $A$에 무게가 음수인 순환이 있고 $i$가 그 위의 꼭짓점이면, $i$에서 $i$로 가는 걸음의 무게 전체의 집합은 아래로 유계가 아니다.
:::

:::english
Let $A$ be an $n \times n$ tropical matrix. If every cycle of $\mathsf{D}(A)$ has weight $\ge 0$ (possibly there are no cycles), the **Kleene star** of $A$ is $A^* = E_n \oplus A \oplus \cdots \oplus A^{\odot(n-1)}$; for $n = 1$ it is $E_1$. In (1)–(3) assume that every cycle has weight $\ge 0$. (1) If there is a walk from $i$ to $j$, then $(A^*)_{ij}$ is the least weight of all walks from $i$ to $j$; otherwise it is $\infty$. In particular $A^* \le A^{\odot l}$ for all $l \ge 0$. (2) (i) $(A^*)_{ii} = 0$ and $A^* \le A$. (ii) $(A^*)_{ij} \le (A^*)_{ik} + (A^*)_{kj}$ and $A^* \odot A^* = A^*$. (iii) $A^* = E_n \oplus (A \odot A^*) = E_n \oplus (A^* \odot A)$. (3) Let $b \in \mathbb{R}_\infty^n$ and $x = A^* \odot b$. (i) $x = (A \odot x) \oplus b$, and every $y \in \mathbb{R}_\infty^n$ with $y = (A \odot y) \oplus b$ satisfies $y \le x$. (ii) If every cycle has positive weight, then $x$ is the only possible $y \in \mathbb{R}^n$ with $y = (A \odot y) \oplus b$. (4) If $A$ has a cycle of negative weight and $i$ lies on it, then the set of weights of walks from $i$ to $i$ is not bounded below.
:::

## 직관

$a_{ij}$를 $i$에서 $j$로 바로 가는 비용이라 하면 $A^*$는 어떻게 가든 가장 싸게 가는 비용의 표입니다. 걸음은 한없이 많지만, 한 바퀴 도는 데 드는 비용이 음수가 아니면 같은 곳을 두 번 지날 까닭이 없으므로 $n - 1$걸음까지만 보면 됩니다. 그래서 유한 번의 계산으로 표가 나옵니다.

이름은 보통의 등비급수와 견주면 이해하기 쉽습니다. $1 + a + a^2 + \cdots$가 방정식 $x = ax + 1$을 풀듯이, 열대의 합 $E_n \oplus A \oplus A^{\odot 2} \oplus \cdots$가 $x = (A \odot x) \oplus b$를 풉니다. (3)이 그 말입니다. 열대에서는 $n$제곱부터의 항이 최솟값에 아무것도 보태지 않아 합이 유한한 데서 멈춥니다. 문자열을 이어 붙여 만드는 [[formal-language|언어의 클레이니 별]]도 거듭제곱을 모두 모은 것이어서 이름이 같지만, 다른 대상입니다.

(3)의 방정식은 최단 경로로 읽을 수 있습니다. $b_j$를 $j$에서 멈출 때 내는 값이라 하면, $x_i$는 $i$에서 출발해 어디선가 멈출 때까지 드는 비용의 최솟값입니다. 지금 멈추거나($b_i$), 한 걸음 가서 남은 문제를 푸는 것($\min_j (a_{ij} + x_j)$) 가운데 싼 쪽을 고릅니다.

## 증명

:::idea
(1)은 앞 항목의 (1)과 (5)를 합친 것이고, (2)는 걸음을 잇고 첫 화살표를 떼는 일이다. (3)의 유일성은 $y$가 $x$보다 작은 꼭짓점들만 따라 걸어서 무게가 $0$인 순환을 찾아 모순을 얻는다.
:::

:::hint
$y = (A \odot y) \oplus b$에서 $y \le A \odot y$이고 $y \le b$입니다. 단조성으로 $y \le A^{\odot l} \odot b$를 얻어 보세요.
:::

:::proof
**(1)** 걸음의 무게에 관한 항목의 (1)에 의해 $(A^*)_{ij}$는 $i$에서 $j$로 가는 길이 $n - 1$ 이하인 걸음의 무게 가운데 가장 작은 것이고, 그런 걸음이 없으면 $\infty$이다. $i$에서 $j$로 가는 걸음 $w$가 있으면, 그 항목의 (5)에 의해 길이 $n - 1$ 이하이고 무게가 $|w|_A$ 이하인 걸음이 있다. 그러므로 $(A^*)_{ij} \le |w|_A$이고, $(A^*)_{ij}$는 모든 걸음의 무게 가운데 가장 작은 것이다. $(A^{\odot l})_{ij}$는 $\infty$이거나 어떤 걸음의 무게이므로 $A^* \le A^{\odot l}$이다.

**(2)** (i) $i$에서 $i$로 가는 걸음의 무게는, 길이가 $0$이면 $0$이고 길이가 $1$ 이상이면 순환의 무게의 합이므로(걸음의 무게에 관한 항목의 (4)) $0$ 이상이다. (1)에 의해 $(A^*)_{ii} = 0$이다. $A^* \le A$는 (1)에서 $l = 1$로 둔 것이다.

(ii) 오른쪽이 $\infty$이면 할 일이 없다. 아니면 (1)에 의해 $i$에서 $k$로, $k$에서 $j$로 가는 걸음으로서 무게가 $(A^*)_{ik}$, $(A^*)_{kj}$인 것이 있고, 이은 걸음의 무게가 오른쪽이므로 (1)에 의해 부등식이 성립한다. $k$에 대한 최솟값을 잡으면 $A^* \le A^* \odot A^*$이다. $k = i$로 두면 $(A^* \odot A^*)_{ij} \le (A^*)_{ii} + (A^*)_{ij} = (A^*)_{ij}$이므로 등호가 성립한다.

(iii) $E_n \oplus (A \odot A^*)$의 $(i, j)$ 성분은 길이 $0$인 걸음(이 있으면 그것)의 무게와, 첫 화살표 $(i, k)$ 뒤에 $k$에서 $j$로 가는 걸음을 이은 것의 무게 가운데 가장 작은 것이다. 길이 $1$ 이상인 걸음은 모두 이렇게 얻어지므로 이것은 $i$에서 $j$로 가는 모든 걸음의 무게 가운데 가장 작은 것이고, 걸음이 없으면 $\infty$이다. (1)에 의해 $(A^*)_{ij}$이다. 마지막 화살표를 떼면 둘째 식이 나온다.

**(3)** (i) (2)의 (iii)과 열대 행렬의 (1)에 의해 $x = (E_n \oplus (A \odot A^*)) \odot b = b \oplus (A \odot x)$이다. $y = (A \odot y) \oplus b$라 하자. $y \le A \odot y$이므로 단조성을 되풀이하면 모든 정수 $l \ge 0$에서 $y \le A^{\odot l} \odot y$이고, $y \le b$이므로 $y \le A^{\odot l} \odot b$이다. $l = 0, \dots, n - 1$에 대한 열대 합을 잡으면 분배법칙에 의해 $y \le A^* \odot b = x$이다.

(ii) $y \in \mathbb{R}^n$이 해이고 $y \ne x$라 하자. (i)에 의해 $I = \{i : y_i < x_i\}$는 공집합이 아니다. $i \in I$라 하자. $y_i = b_i$이면 $x_i \le b_i = y_i$가 되어 어긋난다. 그러므로 $y_i = \min_j (a_{ij} + y_j)$이고, $y_i = a_{ij} + y_j$인 가장 작은 $j$를 $f(i)$라 하자. $f(i) \notin I$이면 $y_{f(i)} = x_{f(i)}$이므로 $y_i = a_{i f(i)} + x_{f(i)} \ge x_i$가 되어 어긋난다. 따라서 $f(i) \in I$이다.

$i \in I$에서 시작하는 걸음 $i, f(i), f(f(i)), \dots$를 $n$걸음 걸으면 걸음의 무게에 관한 항목의 (3)에 의해 그 안에 순환 $c$가 있다. $c$의 길이를 $l$이라 하면 $c(h) = f(c(h-1))$이므로
$$
\begin{aligned}
|c|_A &= \sum_{h=1}^{l} (y_{c(h-1)} - y_{c(h)}) \\
&= y_{c(0)} - y_{c(l)} = 0
\end{aligned}
$$
이다. 모든 순환의 무게가 양수라는 것과 어긋난다.

**(4)** 순환을 $i$에서 시작하도록 돌려 $c$라 하자. 같은 화살표를 지나므로 무게는 같다. $c$를 $r$번 이은 걸음의 무게는 $r\,|c|_A$이고, $|c|_A < 0$이므로 $r$을 크게 하면 어떤 실수보다도 작아진다.
:::

## 예시와 반례

:::example[최단 경로의 표]
$$
A = \begin{pmatrix} \infty & 4 & 1 \\ 1 & \infty & \infty \\ \infty & 2 & \infty \end{pmatrix}
$$
의 순환의 무게는 $5$와 $4$로 양수입니다. $A^{\odot 2}$를 계산해 열대 합을 잡으면
$$
A^* = \begin{pmatrix} 0 & 3 & 1 \\ 1 & 0 & 2 \\ 3 & 2 & 0 \end{pmatrix}
$$
입니다. $1$에서 $2$로 바로 가면 $4$이지만 $3$을 거치면 $1 + 2 = 3$입니다. $b = (10, 0, \infty)$이면 $x = A^* \odot b = (3, 0, 2)$이고, 실제로 $\min(4 + 0,\ 1 + 2,\ 10) = 3$, $\min(1 + 3,\ 0) = 0$, $2 + 0 = 2$입니다.
:::

:::counterexample[무게가 0 인 순환이 있을 때 해가 여럿인 예]
$n = 1$, $A = (0)$, $b = (5)$이면 방정식은 $y = \min(0 + y,\ 5)$입니다. $5$ 이하인 모든 실수가 해입니다. 그 가운데 가장 큰 $5$가 $A^* \odot b$입니다.
:::

## 확인 질문

:::check[무게가 음수인 화살표가 있으면 $A^*$를 정할 수 없는가?]
정할 수 있는 때가 있습니다. 조건은 화살표가 아니라 순환에 관한 것입니다. $A = \begin{pmatrix} \infty & -3 \\ 4 & \infty \end{pmatrix}$의 순환은 무게가 $1$이므로 $A^* = \begin{pmatrix} 0 & -3 \\ 4 & 0 \end{pmatrix}$입니다.
:::

:::check[$(A^*)^*$는 무엇인가?]
$A^*$입니다. $A^*$의 닫힌 걸음의 무게는 (2)의 (ii)의 삼각부등식을 되풀이하면 $(A^*)_{ii} = 0$ 이상이므로 클레이니 별이 있습니다. $A^*$의 거듭제곱은 $0$제곱인 $E_n$과 $A^*$뿐이고 $A^* \le E_n$이므로, $n \ge 2$이면 열대 합은 $A^*$입니다. $n = 1$이면 둘 다 $E_1$입니다.
:::
