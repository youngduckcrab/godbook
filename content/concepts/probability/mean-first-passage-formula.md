---
title: 평균 첫 도달 시간의 공식
title_en: Formula for Mean First Passage Times
aliases: [근본 행렬로 구하는 평균 첫 도달 시간, mean first passage formula, mean first passage times from the fundamental matrix]
kind: theorem
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 에르고딕 연쇄의 근본 행렬 Z 와 고정 확률벡터 w 로 평균 첫 도달 시간이 μᵢⱼ = (zⱼⱼ − zᵢⱼ)/wⱼ 로 주어진다는 것을, 평균 시간의 행렬 방정식에 왼쪽에서 Z 를 곱해 증명한다.
requires: [set-operations, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, transpose, diagonalizable, invertible-matrix, stochastic-matrix, ergodic-and-regular-chains, fixed-vector-of-an-ergodic-chain, ergodic-fundamental-matrix, mean-first-passage-and-recurrence-times, mean-passage-time-equations, mean-recurrence-time-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, 소절 Using the Fundamental Matrix to Calculate the Mean First Passage Matrix 의 Lemma 11.2 (p.458–459), Theorem 11.16 과 그 증명 (p.459–460), Example 11.26 (p.458), Example 11.27 (p.460); 11.5절 연습문제 1 (p.466)
    checked: original
    note: "출처의 Theorem 11.16(p.459)은 에르고딕 연쇄의 평균 첫 도달 시간 행렬 M 이 근본 행렬 Z 와 고정 확률벡터 w 로 m_ij = (z_jj − z_ij)/w_j 로 정해진다고 진술한다. 이 항목의 (3)이 이것이고, 기호는 μ_{i,j} 이다. 출처의 증명(p.459–460)은 식 (11.6) (I − P)M = C − D 에 왼쪽에서 Z 를 곱해 'from Lemma 11.2' 로 Z(I − P)M = C − ZD 를 얻고, 다시 Lemma 11.2 로 M − WM = C − ZD, 곧 M = C − ZD + WM 을 얻은 뒤, 식 (11.8) m_ij = 1 − z_ij r_j + (wM)_j 와 m_jj = 0 에서 식 (11.9) (wM)_j = z_jj r_j − 1 을 얻고 두 식을 빼서 r_j = 1/w_j 를 쓴다. 이 항목의 (1)이 M = C − ZD + WM 이고 (2)가 식 (11.9)이며, 증명은 같은 길이다. 출처가 Lemma 11.2 로 한 줄에 적는 ZC = C 는 이 항목에서 C = c_r c_r^T 와 결합법칙, Zc_r = c_r 로 적었다. Lemma 11.2(p.458–459)의 Zc = c, wZ = w, Z(I − P) = I − W 는 이 사이트에서 에르고딕 연쇄의 근본 행렬 항목의 (2)에 있다. (4)는 이 항목이 (3)과 평균 첫 도달 시간 항목의 (2)에서 끌어낸 것이다. 출처의 Example 11.27(p.460)은 오즈의 날씨에서 m_12 = (z_22 − z_12)/w_2 = 4 를 계산하고 M 전체를 적는다. 예시 '세 상태 연쇄의 근본 행렬로 구한 평균 첫 도달 시간'은 Example 11.27 과 같은 계산을 다른 행렬에 한 것이고, 11.5절 연습문제 1(p.466)도 두 상태 연쇄의 Z 를 구해 M 을 계산하게 한다. 확인 질문 '근본 행렬의 성분에 음수가 있어도 평균 첫 도달 시간은 양수인가?' 와 같은 모습은 Example 11.26(p.458)의 Z 가 음수인 성분 −14/75 를 갖고 Example 11.27(p.460)의 M 의 대각 밖 성분이 모두 양수인 데에서도 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 오즈의 케메니 상수 32/15 와 원 위의 걸음 r = 5 의 값 4 를 sympy로 재계산). 계산으로 거짓이던 반례 문장 1건과 직관·확인 질문의 경계 문장을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$과 줄여 쓴 성분 $u_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 전치행렬 $c_r^T$는 [[transpose|전치행렬]]의 것, 대각행렬 $\operatorname{diag}(\lambda_1, \dots, \lambda_r)$은 [[diagonalizable|대각화 가능]]의 것이다. 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이고, $w$와 $W = c_r w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1), (3)의 것, 근본 행렬 $Z$는 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 것이며 그 $(i, j)$ 성분을 $z_{i,j}$로 쓴다. 평균 첫 도달 시간 $\mu_{i,j}$, 평균 귀환 시간 $\rho_j$와 평균 첫 도달 시간 행렬 $M$은 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이다.

1. (행렬 꼴)
   $$
   \begin{aligned}
   M &= c_r c_r^T - Z \operatorname{diag}(\rho_1, \dots, \rho_r) \\
   &\qquad + WM
   \end{aligned}
   $$
   이다. 성분으로 쓰면 모든 상태 $i$, $j$에서 $\mu_{i,j} = 1 - z_{i,j}\,\rho_j + (wM)_j$이다.
2. ($wM$의 성분) 모든 상태 $j$에서
   $$
   (wM)_j = z_{j,j}\,\rho_j - 1 = \frac{z_{j,j}}{w_j} - 1
   $$
   이다.
3. (평균 첫 도달 시간의 공식) 모든 상태 $i$, $j$에서
   $$
   \mu_{i,j} = \frac{z_{j,j} - z_{i,j}}{w_j}
   $$
   이다. $i = j$이면 두 변은 모두 $0$이다.
4. (근본 행렬의 열에서 대각성분이 가장 크다) $i \ne j$인 모든 상태 $i$, $j$에서 $z_{j,j} - z_{i,j} \ge w_j > 0$이다.
:::

:::english
Transition matrices, states, the $r \times 1$ matrix $c_r$ all of whose entries are $1$ and the abbreviated entries $u_j$ are as in the entry on stochastic matrices; the transpose $c_r^T$ is as in the entry on transposes, and the diagonal matrix $\operatorname{diag}(\lambda_1, \dots, \lambda_r)$ is as in the entry on diagonalizable matrices. Ergodic chains are as in the entry on ergodic and regular chains; $w$ and $W = c_r w$ are as in (1), (3) of the entry on fixed vectors of an ergodic chain; the fundamental matrix $Z$ is as in the entry on the fundamental matrix of an ergodic chain, and its $(i, j)$ entry is written $z_{i,j}$. The mean first passage times $\mu_{i,j}$, the mean recurrence times $\rho_j$ and the mean first passage matrix $M$ are as in the entry on mean first passage times and mean recurrence times. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix which is an ergodic chain.

1. (Matrix form)
   $$
   \begin{aligned}
   M &= c_r c_r^T - Z \operatorname{diag}(\rho_1, \dots, \rho_r) \\
   &\qquad + WM.
   \end{aligned}
   $$
   In entries: for all states $i$, $j$, $\mu_{i,j} = 1 - z_{i,j}\,\rho_j + (wM)_j$.
2. (Entries of $wM$) For every state $j$,
   $$
   (wM)_j = z_{j,j}\,\rho_j - 1 = \frac{z_{j,j}}{w_j} - 1.
   $$
3. (Formula for mean first passage times) For all states $i$, $j$,
   $$
   \mu_{i,j} = \frac{z_{j,j} - z_{i,j}}{w_j}.
   $$
   If $i = j$, both sides are $0$.
4. (The diagonal entry is the largest in its column of the fundamental matrix) For all states $i \ne j$, $z_{j,j} - z_{i,j} \ge w_j > 0$.
:::

## 직관

[[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 행렬 등식 $(I_r - P)M = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)$은 $I_r - P$가 가역이 아니어서 바로 풀 수 없습니다. $Pc_r = c_r$이므로 $(I_r - P)c_r$이 영행렬이기 때문입니다. 근본 행렬 $Z$는 $I_r - P$에 $W$를 더해 가역으로 만든 것의 역행렬이고, $Z(I_r - P) = I_r - W$이므로 왼쪽에서 $Z$를 곱하면 $M$이 거의 풀립니다. 남는 것은 $WM$인데, $W$의 행은 모두 $w$이므로 $WM$의 $j$번째 열은 성분이 모두 같은 열입니다. 그래서 $M$의 $j$번째 열에서 대각성분 $\mu_{j,j} = 0$을 빼면 이 미지의 항이 사라지고 (3)이 남습니다.

$P$가 정칙 연쇄이면 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (4)에 의해 $Z = \sum_{n=0}^{\infty} (P - W)^n$이고 그 (3)에 의해 $n \ge 1$인 항은 $P^n - W$입니다. 그러면 $z_{i,j}$는 시각 $0$의 몫 $(I_r)_{i,j}$에, 시각 $n \ge 1$마다 $i$에서 출발해 $j$에 있을 확률 $(P^n)_{i,j}$가 극한값 $w_j$보다 얼마나 큰지를 모두 더한 양이고, $z_{j,j} - z_{i,j}$는 "$j$에서 출발한 덕분에 $i$에서 출발한 것보다 $j$에 더 머무는 양"입니다. $i$에서 출발하면 $j$에 닿기 전 평균 $\mu_{i,j}$걸음 동안 $j$에 한 번도 없고, 닿은 뒤에는 $j$에서 출발한 것과 같으므로, 그 차이는 대략 $\mu_{i,j}$걸음 동안 머물렀어야 할 몫 $w_j \mu_{i,j}$입니다. (3)이 이것을 정확한 등식으로 말합니다. 이 문단은 정칙 연쇄에서의 읽는 법일 뿐이고, 아래 증명은 급수를 쓰지 않으며 정칙이 아닌 에르고딕 연쇄에도 통합니다.

## 증명

:::idea
[[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (3)의 양변에 왼쪽에서 $Z$를 곱하고 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (2)를 쓴다. 그 결과의 $(j, j)$ 성분에서 $(wM)_j$를 구하고, $(i, j)$ 성분에서 뺀다.
:::

:::hint
$W = c_r w$이므로 $WM = c_r(wM)$이고, 이 행렬의 $(i, j)$ 성분은 $i$와 무관하게 $(wM)_j$이다.
:::

:::proof
행렬의 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산하고, 결합법칙·분배법칙·스칼라·단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)로, 덧셈과 뺄셈은 [[matrix|행렬]]의 (1)로 계산한다. 두 행렬이 같다는 것은 행렬의 (2)로 성분을 비교해 보인다. $D = \operatorname{diag}(\rho_1, \dots, \rho_r)$로 줄여 쓴다.

**(1)의 증명.** 평균 시간의 첫걸음 방정식의 (3)에 의해 $(I_r - P)M = c_r c_r^T - D$이다. 양변에 왼쪽에서 $Z$를 곱한다. 에르고딕 연쇄의 근본 행렬의 (2)에 의해 $Z(I_r - P) = I_r - W$이므로 왼쪽은
$$
\begin{aligned}
Z(I_r - P)M &= (I_r - W)M \\
&= M - WM
\end{aligned}
$$
이다. 오른쪽의 첫 항은 결합법칙과 근본 행렬의 (2)의 $Zc_r = c_r$에 의해 $Z(c_r c_r^T) = (Zc_r)c_r^T = c_r c_r^T$이다. 따라서 $M - WM = c_r c_r^T - ZD$이고, 양변에 $WM$을 더하면 (1)의 행렬 등식이 나온다.

성분을 계산하자. $i$, $j$를 상태라 하자. [[transpose|전치행렬]]의 정의에 의해 $c_r^T$는 모든 성분이 $1$인 $1 \times r$ 행렬이므로 $c_r c_r^T$의 $(i, j)$ 성분은 $1 \cdot 1 = 1$이다. $ZD$의 $(i, j)$ 성분은 $z_{i,1} d_{1,j} + \cdots + z_{i,r} d_{r,j}$이고, 여기서 $d_{k,j}$는 [[diagonalizable|대각화 가능]]의 정의에 의해 $k = j$이면 $\rho_j$, $k \ne j$이면 $0$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)로 이 합을 $\{1, \dots, r\}$ 위의 합으로 보고, 그 (5)의 (ii)를 $E = \{j\}$에 써서([[set-operations|집합의 연산]]) $\{j\}$ 위의 합 $z_{i,j}\rho_j$(그 (1)의 (iii))와 $\{1, \dots, r\} - \{j\}$ 위의 합으로 나누면, 뒤의 합은 모든 항이 $0$이므로 그 (4)의 (iv)에 의해 $0$이다. 곧 $ZD$의 $(i, j)$ 성분은 $z_{i,j}\rho_j$이다. 끝으로 결합법칙에 의해 $WM = (c_r w)M = c_r(wM)$이고 $wM$은 $1 \times r$ 행렬이므로, $c_r(wM)$의 $(i, j)$ 성분은 $1 \cdot (wM)_j = (wM)_j$이다. 세 성분을 모으면 $\mu_{i,j} = 1 - z_{i,j}\rho_j + (wM)_j$이다.

**(2)의 증명.** $j$를 상태라 하자. (1)의 성분 꼴을 $i = j$에 쓰면 $\mu_{j,j} = 0$이므로 $0 = 1 - z_{j,j}\rho_j + (wM)_j$, 곧 $(wM)_j = z_{j,j}\rho_j - 1$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해 $\rho_j = \tfrac{1}{w_j}$이므로 $z_{j,j}\rho_j = \tfrac{z_{j,j}}{w_j}$이다.

**(3)의 증명.** $i$, $j$를 상태라 하자. (1)의 성분 꼴과 (2)에 의해
$$
\begin{aligned}
\mu_{i,j} &= 1 - z_{i,j}\rho_j + (z_{j,j}\rho_j - 1) \\
&= (z_{j,j} - z_{i,j})\rho_j
\end{aligned}
$$
이고, 평균 귀환 시간 정리의 (1)에 의해 $\rho_j = \tfrac{1}{w_j}$이므로 (3)의 등식이 성립한다. $i = j$이면 오른쪽의 분자는 $z_{j,j} - z_{j,j} = 0$이고 왼쪽은 정의에 의해 $\mu_{j,j} = 0$이다.

**(4)의 증명.** $i \ne j$라 하자. (3)의 양변에 $w_j$를 곱하면 $z_{j,j} - z_{i,j} = w_j \mu_{i,j}$이다. [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (2)에 의해 $\mu_{i,j} \ge 1$이고 에르고딕 연쇄의 고정 벡터의 (1)에 의해 $w_j > 0$이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)에 의해 $w_j \mu_{i,j} \ge w_j \cdot 1 = w_j > 0$이다.
:::

## 예시와 반례

:::example[세 상태 연쇄의 근본 행렬로 구한 평균 첫 도달 시간]
[[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 예시 '세 상태 연쇄의 평균 첫 도달 시간 행렬'의
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
에서 [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 예시에 의해 $w = \left(\tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3}\right)$입니다. $W$의 행은 모두 $w$이므로
$$
\begin{gathered}
I_3 - P + W = \begin{pmatrix} \tfrac{7}{6} & -\tfrac{1}{2} & \tfrac{1}{3} \\ -\tfrac{1}{6} & \tfrac{7}{6} & 0 \\ \tfrac{1}{6} & 0 & \tfrac{5}{6} \end{pmatrix}, \\
Z = \begin{pmatrix} \tfrac{35}{36} & \tfrac{5}{12} & -\tfrac{7}{18} \\ \tfrac{5}{36} & \tfrac{11}{12} & -\tfrac{1}{18} \\ -\tfrac{7}{36} & -\tfrac{1}{12} & \tfrac{23}{18} \end{pmatrix}
\end{gathered}
$$
이고, 두 행렬을 곱하면 $I_3$이 나옵니다. (3)으로 몇 성분을 구하면
$$
\begin{aligned}
\mu_{2,1} &= \tfrac{z_{1,1} - z_{2,1}}{w_1} = \left(\tfrac{35}{36} - \tfrac{5}{36}\right) \cdot 6 = 5, \\
\mu_{1,2} &= \tfrac{z_{2,2} - z_{1,2}}{w_2} = \left(\tfrac{11}{12} - \tfrac{5}{12}\right) \cdot 2 = 1, \\
\mu_{1,3} &= \tfrac{z_{3,3} - z_{1,3}}{w_3} = \left(\tfrac{23}{18} + \tfrac{7}{18}\right) \cdot 3 = 5
\end{aligned}
$$
이고, 나머지도 같은 계산으로 첫걸음 방정식의 예시의 $M$과 일치합니다. (2)를 첫째 열에서 확인하면 $(wM)_1 = \tfrac{1}{2} \cdot 5 + \tfrac{1}{3} \cdot 7 = \tfrac{29}{6}$이고 $\tfrac{z_{1,1}}{w_1} - 1 = \tfrac{35}{6} - 1 = \tfrac{29}{6}$입니다.
:::

:::counterexample[고정 확률벡터가 아닌 확률벡터로 만든 행렬]
(3)의 $w$와 $Z$는 고정 확률벡터와 그것으로 만든 근본 행렬이어야 합니다. 바로 위 예시의 $P$에서 고정 확률벡터가 아닌 확률벡터 $u = \left(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\right)$로 $I_3 - P + c_3 u$를 만들면 이 행렬도 가역이고, 그 역행렬은
$$
Y = \begin{pmatrix} \tfrac{5}{6} & \tfrac{1}{2} & -\tfrac{1}{3} \\ 0 & 1 & 0 \\ -\tfrac{1}{3} & 0 & \tfrac{4}{3} \end{pmatrix}
$$
입니다(곱해서 $I_3$이 되는지 확인할 수 있습니다). 그런데 (3)의 식에 $Y$와 $u$를 넣으면 $\tfrac{y_{2,2} - y_{1,2}}{u_2} = \left(1 - \tfrac{1}{2}\right) \cdot 3 = \tfrac{3}{2}$이어서 $\mu_{1,2} = 1$과 다릅니다. 어디서 어긋나는지 봅시다. $Y$의 행의 합은 모두 $1$이므로 $Yc_3 = c_3$이고, $Y(I_3 - P) = Y(I_3 - P + c_3 u) - (Yc_3)u = I_3 - c_3 u$입니다. 그래서 (1)과 (2)의 증명은 $Z$, $W$, $w$ 대신 $Y$, $c_3 u$, $u$로 그대로 통하고, 그 끝의 $\mu_{i,j} = (y_{j,j} - y_{i,j})\rho_j$도 성립합니다. 실제로 $\left(1 - \tfrac{1}{2}\right) \cdot \rho_2 = \tfrac{1}{2} \cdot 2 = 1$입니다. 어긋나는 것은 마지막 단계 $\rho_j = \tfrac{1}{w_j}$입니다. $u$는 고정 확률벡터가 아니므로($uP = \left(\tfrac{1}{9}, \tfrac{11}{18}, \tfrac{5}{18}\right) \ne u$) [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]를 쓸 수 없고, 실제로 $\rho_2 = 2 \ne 3 = \tfrac{1}{u_2}$입니다.
:::

## 확인 질문

:::check[상태가 하나인 연쇄에서 (3)은 무엇을 말하는가?]
$r = 1$이면 $P = I_1$이고 $w = I_1$, $W = I_1$이므로 $I_1 - P + W = I_1$이고 $Z = I_1$입니다. (3)은 $\mu_{1,1} = \tfrac{1 - 1}{1} = 0$이라는 것만 말하고, 이것은 정의의 약속 $\mu_{1,1} = 0$과 같습니다. (2)는 $(wM)_1 = 0 = 1 \cdot 1 - 1$입니다.
:::

:::check[근본 행렬의 성분에 음수가 있어도 평균 첫 도달 시간은 양수인가?]
그렇습니다. 바로 위 예시의 $Z$는 $z_{1,3} = -\tfrac{7}{18}$처럼 음수인 성분이 있지만, (4)에 의해 $i \ne j$이면 $z_{j,j} - z_{i,j} \ge w_j > 0$이므로 (3)의 값은 언제나 양수이고, 실제로 $1$ 이상입니다. 이 연쇄는 $P^2$의 성분이 모두 양수인 정칙 연쇄이므로, 직관의 읽는 법으로는 음수인 성분이 "$i$에서 출발하면 극한값 $w_j$에 비해 $j$에 덜 머문다"는 뜻입니다.
:::
