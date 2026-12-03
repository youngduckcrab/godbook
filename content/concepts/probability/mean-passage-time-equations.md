---
title: 평균 시간의 첫걸음 방정식
title_en: First-Step Equations for Mean Passage Times
aliases: [평균 첫 도달 시간의 방정식, 평균 첫 도달 시간 행렬의 방정식, equations for mean first passage times]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 에르고딕 연쇄의 평균 첫 도달 시간과 평균 귀환 시간이 첫걸음으로 나눈 방정식을 만족하고, 이것을 행렬로 모으면 (I − P)M 이 모든 성분이 1 인 행렬에서 평균 귀환 시간의 대각행렬을 뺀 것과 같다는 것, 그리고 대각성분이 0 인 해는 M 하나뿐이라는 것을 증명한다.
requires: [set, set-operations, injective-surjective-bijective, real-number-arithmetic, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, transpose, diagonalizable, stochastic-matrix, transition-matrix-outside-a-set, fundamental-matrix-of-a-set, first-hitting-path-space, first-step-equations, mean-first-passage-and-recurrence-times]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 소절 Mean Recurrence Time 의 식 (11.2)–(11.4) 와 그 앞 문단 (p.454–455), 소절 Mean First Passage Matrix and Mean Recurrence Matrix 의 식 (11.5)–(11.6) (p.455); 11.5절 연습문제 4 (p.466)
    checked: original
    note: "출처는 i ≠ j 일 때 첫걸음의 결과로 나누어 m_ij = p_ij + Σ_{k≠j} p_ik(m_kj + 1) 을 세우고 Σ_k p_ik = 1 로 식 (11.2) m_ij = 1 + Σ_{k≠j} p_ik m_kj 를 얻으며(p.454–455), 같은 방법으로 (11.3) r_i = Σ_k p_ik(m_ki + 1), (11.4) r_i = 1 + Σ_k p_ik m_ki 를 얻는다(p.455). 이 항목의 (1), (2)가 이 식들이고 기호는 μ_{i,j}, ρ_i 이다. 출처는 m_kj 가 유한하다는 것을 따로 보이지 않고 이 계산을 한다. 이 항목은 첫걸음 방정식 항목의 (3)이 [0, ∞] 에서 세운 식과 평균 첫 도달 시간 항목의 (1)의 유한성으로 증명한다. 출처는 m_ij 를 대각성분이 0 인 행렬 M(mean first passage matrix), r_i 를 대각성분으로 갖는 행렬 D(mean recurrence matrix), 모든 성분이 1 인 r × r 행렬 C 를 두고 식 (11.5) M = PM + C − D, (11.6) (I − P)M = C − D 를 적는다(p.455). 이 항목의 (3)이 (11.6)이고, C 를 c_r c_r^T 로, D 를 diag(ρ_1, …, ρ_r) 로 썼다. 출처는 같은 문단에서 'Equation 11.6 with m_ii = 0 implies Equations 11.2 and 11.4' 라고 적는다. 이것은 식 사이의 함의이고, 출처는 그 식들의 해가 하나뿐이라는 것을 적지 않는다. 이 항목의 (4)와 (5)는 그 식들의 해가 M 의 열과 M 하나뿐이라는 것을 진술하고 증명한다. 반례 '대각성분의 조건을 빼면 (3)의 해가 여럿인 예' 는 그 문장의 조건 'with m_ii = 0' 이 빠지면 해가 정해지지 않음을 보인다. 확인 질문 '2 × 2 전이행렬의 평균 첫 도달 시간은?'은 출처 11.5절 연습문제 4(p.466)가 Example 11.4 의 두 상태 연쇄에서 일반 a, b 에 대해 평균 귀환 시간을 구하게 하는 것과 같은 행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Cor 11.1 증명의 유한성 문장 직접 검색, ρ = 1/w 대조). r = 1 에서 부정확하던 문장 1건과 출처 메모·근거를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 모든 성분이 $1$인 $m \times 1$ 행렬 $c_m$과 줄여 쓴 성분 $x_i$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고($m$은 자연수), 전치행렬 $c_r^T$는 [[transpose|전치행렬]]의 것, 대각행렬 $\operatorname{diag}(\lambda_1, \dots, \lambda_r)$은 [[diagonalizable|대각화 가능]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 상태 $j$에 대하여 $\sum_{k \ne j}$는 $\{1, \dots, r\} - \{j\}$ 위의 합이다. 평균 첫 도달 시간 $\mu_{i,j}$, 평균 귀환 시간 $\rho_j$와 평균 첫 도달 시간 행렬 $M$은 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이다. $c_r c_r^T$는 모든 성분이 $1$인 $r \times r$ 행렬이다.

1. (평균 첫 도달 시간) $i \ne j$인 상태 $i$, $j$에서
   $$
   \begin{aligned}
   \mu_{i,j} &= 1 + \sum_{k \ne j} p_{i,k} \, \mu_{k,j} \\
   &= 1 + (PM)_{i,j}
   \end{aligned}
   $$
   이다.
2. (평균 귀환 시간) 모든 상태 $j$에서
   $$
   \begin{aligned}
   \rho_j &= 1 + \sum_{k \ne j} p_{j,k} \, \mu_{k,j} \\
   &= 1 + (PM)_{j,j}
   \end{aligned}
   $$
   이다.
3. (행렬 꼴)
   $$
   \begin{aligned}
   &(I_r - P) M \\
   &\quad = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)
   \end{aligned}
   $$
   이다. 곧 $M = PM + c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)$이다.
4. (방정식이 정하는 열) $j$가 상태이고 $x$가 $r \times 1$ 행렬이며, $x_j = 0$이고 $i \ne j$인 모든 상태 $i$에서
   $$
   x_i = 1 + \sum_{k \ne j} p_{i,k} \, x_k
   $$
   라 하자. 그러면 모든 상태 $i$에서 $x_i = \mu_{i,j}$이다. 곧 $x$는 $M$의 $j$번째 열이다.
5. (대각성분이 $0$인 해) $X$가 $r \times r$ 행렬이고, 대각성분이 모두 $0$이며
   $$
   \begin{aligned}
   &(I_r - P) X \\
   &\quad = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)
   \end{aligned}
   $$
   이면 $X = M$이다.
:::

:::english
Transition matrices, states, the $m \times 1$ matrix $c_m$ all of whose entries are $1$ and the abbreviated entries $x_i$ are as in the entry on stochastic matrices ($m$ a natural number); the transpose $c_r^T$ is as in the entry on the transpose, and the diagonal matrix $\operatorname{diag}(\lambda_1, \dots, \lambda_r)$ is as in the entry on diagonalizability. Sums over finite sets are as in the entry on sums over a finite set, and for a state $j$ the sum $\sum_{k \ne j}$ is the sum over $\{1, \dots, r\} - \{j\}$. The mean first passage times $\mu_{i,j}$, the mean recurrence times $\rho_j$ and the mean first passage matrix $M$ are as in the entry on mean first passage times and mean recurrence times. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix which is an ergodic chain. The matrix $c_r c_r^T$ is the $r \times r$ matrix all of whose entries are $1$.

1. (Mean first passage times) For states $i \ne j$,
   $$
   \begin{aligned}
   \mu_{i,j} &= 1 + \sum_{k \ne j} p_{i,k} \, \mu_{k,j} \\
   &= 1 + (PM)_{i,j}.
   \end{aligned}
   $$
2. (Mean recurrence times) For every state $j$,
   $$
   \begin{aligned}
   \rho_j &= 1 + \sum_{k \ne j} p_{j,k} \, \mu_{k,j} \\
   &= 1 + (PM)_{j,j}.
   \end{aligned}
   $$
3. (Matrix form)
   $$
   \begin{aligned}
   &(I_r - P) M \\
   &\quad = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r).
   \end{aligned}
   $$
   That is, $M = PM + c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)$.
4. (The column determined by the equations) Let $j$ be a state and $x$ an $r \times 1$ matrix with $x_j = 0$ such that for every state $i \ne j$
   $$
   x_i = 1 + \sum_{k \ne j} p_{i,k} \, x_k.
   $$
   Then $x_i = \mu_{i,j}$ for every state $i$. That is, $x$ is the $j$th column of $M$.
5. (The solution with zero diagonal) If $X$ is an $r \times r$ matrix all of whose diagonal entries are $0$ and
   $$
   \begin{aligned}
   &(I_r - P) X \\
   &\quad = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r),
   \end{aligned}
   $$
   then $X = M$.
:::

## 직관

$i \ne j$에서 출발하면 첫 걸음을 내딛는 데 $1$이 들고, 그 걸음이 $k$로 가면 그때부터는 $k$에서 새로 출발한 것과 같아 평균 $\mu_{k,j}$가 더 듭니다. 첫 걸음이 바로 $j$로 가면 더 들 것이 없는데, 이것은 $\mu_{j,j} = 0$이라는 약속과 맞습니다. 그래서 (1)의 둘째 줄처럼 $k$를 모든 상태에 걸쳐 더해도 같은 값이 나옵니다. (2)는 출발점이 $j$ 자신인 경우이고 같은 셈입니다.

(3)은 (1)과 (2)를 한 행렬 등식으로 모은 것입니다. 대각성분이 아닌 칸은 (1), 대각성분인 칸은 (2)입니다. 그런데 (3)만으로는 $M$이 정해지지 않습니다. $Pc_r = c_r$이므로 $M$의 모든 행에 같은 $1 \times r$ 행렬 $v$를 더한 $M + c_r v$도 같은 등식을 만족합니다. 대각성분이 $0$이라는 조건이 이 자유를 없애고, (5)가 그 결과입니다.

(4)는 실제로 계산할 때 쓰는 꼴입니다. 열 하나를 구하려면 미지수가 $r - 1$개인 연립일차방정식 하나를 풀면 되고, 그 해는 하나뿐입니다. 근거는 3단원의 근본 행렬이 $X = Q_A X + Y$ 꼴의 방정식을 하나뿐인 해로 푼다는 것입니다.

## 증명

:::idea
(1)과 (2)는 [[first-step-equations|첫걸음 방정식]]의 (3)을 $A = \{j\}$에 쓴 것이다. (3)은 성분마다 비교한다. (4)는 $A = \{j\}$ 밖의 상태로 식을 옮겨 근본 행렬의 방정식 $y = Q_A y + c_t$로 바꾼다. (5)는 (3)의 열을 하나씩 (4)에 넣는다.
:::

:::hint
$k = j$인 항은 $p_{i,j} \mu_{j,j} = 0$이므로 합에 넣어도 빼도 같다.
:::

:::hint
(4)에서는 $y_\kappa = x_{\tau(\kappa)}$로 둔 $(r - 1) \times 1$ 행렬 $y$를 생각한다.
:::

:::proof
"앞 항목"은 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]을, "합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을 뜻한다. 앞 항목의 (1)에 의해 모든 상태 $j$에서 $A = \{j\}$에 대해 [[first-step-equations|첫걸음 방정식]]의 가정이 성립한다.

**먼저 보이는 등식.** 상태 $i$, $j$에 대하여
$$
\begin{aligned}
&\sum_{k \in \{1, \dots, r\}} p_{i,k} \, \mu_{k,j} \\
&\quad = \sum_{k \ne j} p_{i,k} \, \mu_{k,j} = (PM)_{i,j}
\end{aligned}
$$
이다. $\{1, \dots, r\} - \{j\}$는 $\{1, \dots, r\}$의 부분집합이고 $j \in \{1, \dots, r\}$이므로 $\{1, \dots, r\} - (\{1, \dots, r\} - \{j\}) = \{j\}$이다([[set-operations|집합의 연산]]). 합 항목의 (5)의 (ii)와 (1)의 (iii)에 의해 왼쪽은 $\sum_{k \ne j} p_{i,k} \mu_{k,j} + p_{i,j} \mu_{j,j}$이고, $\mu_{j,j} = 0$이므로 첫째 등식이 성립한다. 합 항목의 (2)의 (ii)에 의해 왼쪽은 $p_{i,1} \mu_{1,j} + \cdots + p_{i,r} \mu_{r,j}$이고, [[matrix-product|행렬의 곱]]의 (2)에 의해 이것은 $(PM)_{i,j}$이다.

**(1)의 증명.** $i \ne j$이면 $i$는 $A = \{j\}$ 밖의 상태이다. 첫걸음 방정식의 (3)에 의해
$$
\mathbb{E}_i^A(T) = 1 + \sum_{k \notin A} p_{i,k} \, \mathbb{E}_k^A(T)
$$
이다. 왼쪽은 $\mu_{i,j}$이고, $k \notin A$이면 $k \ne j$이므로 $\mathbb{E}_k^A(T) = \mu_{k,j}$이다. $\sum_{k \notin A}$는 $\sum_{k \ne j}$와 같은 합이므로 첫째 등식이 성립하고, 둘째 등식은 먼저 보인 등식이다.

**(2)의 증명.** 첫걸음 방정식의 (3)을 $A$ 안의 상태 $i = j$에 쓰면 $\mathbb{E}_j^A(T) = 1 + \sum_{k \notin A} p_{j,k} \mathbb{E}_k^A(T)$이다. 왼쪽은 $\rho_j$이고, (1)의 증명과 같이 오른쪽의 합은 $\sum_{k \ne j} p_{j,k} \mu_{k,j}$이다. 둘째 등식은 먼저 보인 등식이다.

**(3)의 증명.** [[matrix|행렬]]의 (1)과 [[matrix-product-properties|행렬의 곱의 성질]]의 (2), (3), (4)에 의해 $(I_r - P)M = M - PM$이므로 그 $(i, j)$ 성분은 $\mu_{i,j} - (PM)_{i,j}$이다. [[transpose|전치행렬]]의 정의에 의해 $c_r^T$는 모든 성분이 $1$인 $1 \times r$ 행렬이므로, 행렬의 곱의 (2)에 의해 $c_r c_r^T$의 $(i, j)$ 성분은 $1 \cdot 1 = 1$이다. [[diagonalizable|대각화 가능]]의 정의에 의해 $\operatorname{diag}(\rho_1, \dots, \rho_r)$의 $(i, j)$ 성분은 $i = j$이면 $\rho_j$, $i \ne j$이면 $0$이다. $i \ne j$이면 (1)에 의해 $\mu_{i,j} - (PM)_{i,j} = 1 = 1 - 0$이다. $i = j$이면 $\mu_{j,j} = 0$과 (2)에 의해 $0 - (PM)_{j,j} = 0 - (\rho_j - 1) = 1 - \rho_j$이다. 모든 성분이 같으므로 행렬의 (2)에 의해 (3)의 등식이 성립한다. 양변에 $PM$을 더하면 둘째 꼴을 얻는다.

**(4)의 증명.** $r = 1$이면 상태는 $j = 1$ 하나이고 $x_1 = 0 = \mu_{1,1}$이다. $r \ge 2$라 하자. $A = \{j\}$로 두면 앞 항목의 (3)에 의해 $t = r - 1 \ge 1$이고, [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (1)의 (i)에 의해 $\tau : \{1, \dots, t\} \to \{1, \dots, r\} - \{j\}$는 전단사이다. $(\kappa, 1)$ 성분이 $x_{\tau(\kappa)}$인 $t \times 1$ 행렬을 $y$라 하자.

$\kappa \in \{1, \dots, t\}$를 정하자. 합 항목의 (3)을 전단사 $\tau$에 쓰고 (2)의 (ii)를 쓰면
$$
\begin{aligned}
&\sum_{k \ne j} p_{\tau(\kappa),k} \, x_k \\
&\quad = \sum_{l \in \{1, \dots, t\}} p_{\tau(\kappa),\tau(l)} \, x_{\tau(l)} \\
&\quad = p_{\tau(\kappa),\tau(1)} \, y_1 + \cdots \\
&\qquad + p_{\tau(\kappa),\tau(t)} \, y_t
\end{aligned}
$$
이다. 집합 밖으로 제한한 행렬의 정의에 의해 $Q_A$의 $(\kappa, l)$ 성분은 $p_{\tau(\kappa),\tau(l)}$이므로, 행렬의 곱의 (2)에 의해 이것은 $(Q_A y)_\kappa$이다. $\tau(\kappa) \ne j$이므로 가정에 의해 $y_\kappa = x_{\tau(\kappa)} = 1 + (Q_A y)_\kappa$이다. 모든 $\kappa$에서 이것이 성립하므로 행렬의 (2)에 의해 $y = Q_A y + c_t$이다. [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (4)의 (i)을 $q = 1$, $Y = c_t$에 쓰면 $y = N_A c_t$이다.

이제 $i$를 상태라 하자. $i = j$이면 $x_j = 0 = \mu_{j,j}$이다. $i \ne j$이면 $\tau$가 전단사이므로 $i = \tau(\kappa)$인 $\kappa$가 있고([[injective-surjective-bijective|전사]]), 앞 항목의 (3)에 의해 $x_i = y_\kappa = (N_A c_t)_\kappa = \mu_{i,j}$이다.

**(5)의 증명.** $j$를 상태라 하고, $X$의 $j$번째 열, 곧 $(i, 1)$ 성분이 $X$의 $(i, j)$ 성분 $x_{i,j}$인 $r \times 1$ 행렬을 $x$라 하자. 가정에 의해 $x_j = x_{j,j} = 0$이다. $i \ne j$이면, (3)의 증명과 같이 가정의 양변의 $(i, j)$ 성분을 계산하면 $x_{i,j} - (PX)_{i,j} = 1$이고, 먼저 보인 등식의 계산을 $\mu$ 대신 $x_{k,j}$로 하면($x_{j,j} = 0$을 쓴다) $(PX)_{i,j} = \sum_{k \ne j} p_{i,k} \, x_k$이다. 따라서 $x$는 (4)의 가정을 만족하고, 모든 $i$에서 $x_{i,j} = \mu_{i,j}$이다. $j$가 아무 상태였으므로 행렬의 (2)에 의해 $X = M$이다.
:::

## 예시와 반례

:::example[세 상태 연쇄의 평균 첫 도달 시간 행렬]
[[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 예시 '세 상태 연쇄에서 상태 3 까지의 평균 첫 도달 시간'의 행렬
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
에서 (4)로 첫째 열을 구해 봅시다. $x_1 = 0$이고
$$
\begin{aligned}
x_2 &= 1 + \tfrac{1}{3} x_2 + \tfrac{1}{3} x_3, \\
x_3 &= 1 + \tfrac{1}{2} x_2 + \tfrac{1}{2} x_3
\end{aligned}
$$
입니다. 둘째 식에서 $x_3 = 2 + x_2$이고, 이것을 첫째 식에 넣으면 $\tfrac{1}{3} x_2 = \tfrac{5}{3}$이므로 $x_2 = 5$, $x_3 = 7$입니다. 따라서 $\mu_{2,1} = 5$, $\mu_{3,1} = 7$이고 (2)에 의해 $\rho_1 = 1 + 1 \cdot 5 + 0 \cdot 7 = 6$입니다.

둘째 열은 $x_2 = 0$, $x_1 = 1 + 0 \cdot x_1 + 0 \cdot x_3$, $x_3 = 1 + 0 \cdot x_1 + \tfrac{1}{2} x_3$에서 $\mu_{1,2} = 1$, $\mu_{3,2} = 2$이고 $\rho_2 = 1 + \tfrac{1}{3} \cdot 1 + \tfrac{1}{3} \cdot 2 = 2$입니다. 셋째 열은 앞 예시의 $\mu_{1,3} = 5$, $\mu_{2,3} = 4$, $\rho_3 = 3$입니다. 모으면
$$
M = \begin{pmatrix} 0 & 1 & 5 \\ 5 & 0 & 4 \\ 7 & 2 & 0 \end{pmatrix}
$$
입니다. (3)을 첫째 행에서 확인하면, $PM$의 첫째 행은 $M$의 둘째 행 $(5, 0, 4)$이므로 $(I_3 - P)M$의 첫째 행은 $(0 - 5, 1 - 0, 5 - 4) = (-5, 1, 1)$이고, $c_3 c_3^T - \operatorname{diag}(6, 2, 3)$의 첫째 행도 $(1 - 6, 1, 1)$입니다.
:::

:::counterexample[대각성분의 조건을 빼면 (3)의 해가 여럿인 예]
바로 위 예시의 $P$와 $M$에서, 첫째 성분이 $1$이고 나머지가 $0$인 $1 \times 3$ 행렬 $v$를 잡아 $X = M + c_3 v$로 둡시다. $X$는 $M$의 첫째 열의 모든 성분에 $1$을 더한 행렬
$$
X = \begin{pmatrix} 1 & 1 & 5 \\ 6 & 0 & 4 \\ 8 & 2 & 0 \end{pmatrix}
$$
입니다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $Pc_3 = c_3$이므로 $(I_3 - P)c_3 v = (c_3 - c_3)v = O$이고, $(I_3 - P)X = (I_3 - P)M$입니다. 곧 $X$도 (3)의 등식을 만족하지만 $X \ne M$입니다. $X$의 $(1, 1)$ 성분이 $0$이 아니므로 (5)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[2 × 2 전이행렬의 평균 첫 도달 시간은?]
$0 < a \le 1$, $0 < b \le 1$이고 $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$이면 $p_{1,2} = a > 0$, $p_{2,1} = b > 0$이므로 $P$는 에르고딕 연쇄입니다. (1)에 의해 $\mu_{1,2} = 1 + (1 - a)\mu_{1,2}$이므로 $a \mu_{1,2} = 1$, 곧 $\mu_{1,2} = \tfrac{1}{a}$입니다. 같은 방법으로 $\mu_{2,1} = \tfrac{1}{b}$이고, (2)에 의해 $\rho_1 = 1 + a \cdot \tfrac{1}{b} = \tfrac{a + b}{b}$, $\rho_2 = \tfrac{a + b}{a}$입니다.
:::

:::check[r = 1 이면 (3)은 무엇을 말하는가?]
$P = I_1$이고 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (4)에 의해 $M$은 $1 \times 1$ 영행렬, $\rho_1 = 1$입니다. 왼쪽은 $(I_1 - I_1)M = O$이고, 오른쪽은 성분이 $1 - 1 = 0$인 $1 \times 1$ 행렬이므로 두 변은 같습니다. 대각성분이 $0$인 $1 \times 1$ 행렬은 영행렬 하나뿐이므로, 이때 (5)는 그 행렬이 $M$이라는 것만 말합니다.
:::
