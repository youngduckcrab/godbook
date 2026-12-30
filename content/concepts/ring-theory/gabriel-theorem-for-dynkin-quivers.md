---
title: 가브리엘 정리 (딘킨 퀴버)
title_en: Gabriel's Theorem for Dynkin Quivers
aliases: [가브리엘의 정리, 딘킨 퀴버의 직기약 표현의 분류, 직기약 표현과 양근, Gabriel's theorem, indecomposable representations and positive roots]
kind: theorem
field: ring-theory
msc: ["16G20", "17B22"]
level: undergrad
summary: 딘킨 퀴버의 직기약 표현의 차원벡터는 티츠 형식의 값이 1인 양의 벡터, 곧 양근이고, 양근마다 그것을 차원벡터로 갖는 직기약 표현이 동형을 빼고 정확히 하나 있다. 그래서 직기약 표현은 유한 개이고, 그 개수는 형만으로 정해지며 화살표의 방향과 체에 상관없다.
requires:
  - field
  - tits-form-of-dynkin-quivers
  - representation-of-a-quiver
  - tits-form-of-a-quiver
  - indecomposable-module
  - positive-roots-as-vectors-with-tits-form-one
  - krull-schmidt-theorem
  - quiver
  - sinks-sources-and-admissible-orderings
  - indecomposables-over-dynkin-quivers-reach-simples
  - reflections-on-dimension-vectors
  - coxeter-transformation-of-a-dynkin-quiver
  - reflection-functors-and-indecomposables
  - reflection-functor
  - direct-sum-of-quiver-representations
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "5.1절, Theorem 5.1.1, p.17"
    checked: original
    note: "출처의 진술은 X 에 dim X 를 대응시키는 것이 직기약 표현의 동형류와 양근 사이의 일대일 대응이고 따라서 직기약 표현이 유한 개라는 것이다. (1), (2)와 (3)의 앞부분이 이것이고, 증명의 짜임도 같다. (3)의 개수는 근의 개수에서, (4)와 (5)는 (2)와 크룰–슈미트 정리에서 나온다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 5.23, p.89; Corollary 5.35, Corollary 5.36, p.95; Corollary 5.37, p.96; 양근의 개수는 Example 5.19, p.88–89; Example 5.9, p.81–83; Example 5.10, p.83–86; 체의 약속은 1.2절, p.7"
    checked: original
    note: "Theorem 5.23 이 같은 진술이고, 세 따름정리가 차례로 차원벡터가 양근이라는 것, 유일성, 존재이다. 출처의 양근은 B(x, x) = 2 인 벡터이고 B 는 대칭 형식이므로 티츠 형식의 값이 1 이라는 말과 같다. 출처는 D_N, E_6, E_7, E_8 의 양근의 개수를 증명 없이 사실로 적는다. 출처는 1.2절에서 따로 말하지 않으면 체가 대수적으로 닫혀 있다고 정해 두었고, 이 항목은 아무 체에서나 진술한다. 예시 '꼭짓점 셋을 한 줄로 이은 퀴버의 여섯 표현'의 두 방향은 Example 5.9 가 공간을 직접 쪼개어 여섯 표현을 구하는 두 방향이다. Example 5.10 은 D_4 의 한 방향에서 같은 방법으로 12개를 구한다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.3 Finite versus infinite, Theorem 1.3, p.4–5; 2 Real and imaginary roots, Theorem 2.1, p.5"
    checked: original
    note: "Theorem 2.1 은 양의 실근마다 그것을 차원벡터로 갖는 직기약 표현이 하나뿐이라는 것이고, 출처는 유한 표현형이면 이 표현들이 직기약 표현의 전부라고 적는다. 체는 아무 체이다. 출처는 두 정리의 증명을 다른 문헌으로 돌린다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 $\mathrm{X}_\ell$형 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이다. $\mathrm{X}_\ell$은 $\mathrm{A}_\ell$($\ell \ge 1$), $\mathrm{D}_\ell$($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ 가운데 하나이고 $\ell = |Q_0|$이다. 표현, 차원벡터, $\mathbb{Z}^{Q_0}$, $x \ge 0$은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 티츠 형식 $q_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. $Q$의 양근은 $q_Q(x) = 1$이고 $x \ge 0$인 $x \in \mathbb{Z}^{Q_0}$이다([[positive-roots-as-vectors-with-tits-form-one|티츠 형식의 값이 1인 벡터와 양근]]). 표현은 모두 $F$ 위의 유한차원 표현이다.

1. (차원벡터는 양근이다) $V$가 $Q$의 직기약 표현이면 $\underline{\dim}\,V$는 $Q$의 양근이다.
2. (양근마다 하나) $\alpha$가 $Q$의 양근이면 $\underline{\dim}\,V = \alpha$인 $Q$의 직기약 표현 $V$가 있고, $\underline{\dim}\,V' = \alpha$인 직기약 표현 $V'$은 모두 $V$와 동형이다.
3. (목록과 개수) $\alpha^{(1)}, \dots, \alpha^{(N)}$이 $Q$의 양근을 한 번씩 늘어놓은 열이라 하자. $\underline{\dim}\,V^{(k)} = \alpha^{(k)}$인 직기약 표현의 열 $V^{(1)}, \dots, V^{(N)}$이 있고, 그런 열마다 $Q$의 모든 직기약 표현은 정확히 하나의 $V^{(k)}$와 동형이다. $N$은 다음과 같다.
   - $\mathrm{A}_\ell$: $\tfrac{1}{2}\ell(\ell + 1)$
   - $\mathrm{D}_\ell$: $\ell(\ell - 1)$
   - $\mathrm{E}_6$: $36$, $\mathrm{E}_7$: $63$, $\mathrm{E}_8$: $120$
4. (모든 표현) (3)의 두 열을 잡으면, $Q$의 모든 표현 $V$에 대하여 $V \cong \bigoplus_{k=1}^{N} (V^{(k)})^{m_k}$인 $0$ 이상의 정수의 열 $m_1, \dots, m_N$이 정확히 하나 있다. 이때 $m_k$는 $V$에서 $V^{(k)}$의 [[krull-schmidt-theorem|직합 중복도]]이고 $\underline{\dim}\,V = \sum_{k=1}^{N} m_k\alpha^{(k)}$이다.
5. (방향과 체) $Q'$이 $Q$에서 화살표의 방향만 바꾼 [[quiver|퀴버]]이고 $F'$이 체이면, $Q'$의 $F'$ 위의 직기약 표현의 차원벡터로 나타나는 $\mathbb{Z}^{Q_0}$의 원소는 $Q$의 $F$ 위의 직기약 표현의 것과 같고, (3)의 $N$도 같다.
:::

:::english
Let $F$ be a field and let $Q$ be a Dynkin quiver of type $\mathrm{X}_\ell$, where $\mathrm{X}_\ell$ is one of $\mathrm{A}_\ell$ ($\ell \ge 1$), $\mathrm{D}_\ell$ ($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ and $\ell = |Q_0|$. The positive roots of $Q$ are the $x \in \mathbb{Z}^{Q_0}$ with $q_Q(x) = 1$ and $x \ge 0$, where $q_Q$ is the Tits form. All representations are finite-dimensional representations over $F$.

1. (Dimension vectors are positive roots) If $V$ is an indecomposable representation of $Q$, then $\underline{\dim}\,V$ is a positive root of $Q$.
2. (One for each positive root) If $\alpha$ is a positive root of $Q$, then there is an indecomposable representation $V$ of $Q$ with $\underline{\dim}\,V = \alpha$, and every indecomposable representation $V'$ with $\underline{\dim}\,V' = \alpha$ is isomorphic to $V$.
3. (The list and its length) Let $\alpha^{(1)}, \dots, \alpha^{(N)}$ be a list of the positive roots of $Q$, each occurring once. There is a sequence of indecomposable representations $V^{(1)}, \dots, V^{(N)}$ with $\underline{\dim}\,V^{(k)} = \alpha^{(k)}$, and for every such sequence each indecomposable representation of $Q$ is isomorphic to exactly one $V^{(k)}$. The number $N$ is as follows.
   - $\mathrm{A}_\ell$: $\tfrac{1}{2}\ell(\ell + 1)$
   - $\mathrm{D}_\ell$: $\ell(\ell - 1)$
   - $\mathrm{E}_6$: $36$, $\mathrm{E}_7$: $63$, $\mathrm{E}_8$: $120$
4. (All representations) Fix the two sequences of (3). For every representation $V$ of $Q$ there is exactly one sequence $m_1, \dots, m_N$ of integers $\ge 0$ with $V \cong \bigoplus_{k=1}^{N} (V^{(k)})^{m_k}$. Here $m_k$ is the multiplicity of $V^{(k)}$ as a direct summand of $V$, and $\underline{\dim}\,V = \sum_{k=1}^{N} m_k\alpha^{(k)}$.
5. (Orientation and field) If $Q'$ is a quiver obtained from $Q$ by changing only the directions of arrows and $F'$ is a field, then the elements of $\mathbb{Z}^{Q_0}$ occurring as dimension vectors of indecomposable representations of $Q'$ over $F'$ are the same as those for $Q$ over $F$, and the number $N$ of (3) is also the same.
:::

## 직관

표현은 행렬의 묶음입니다. 기저를 바꾸는 자유를 모두 쓴 뒤에 무엇이 남는지는 보통 어려운 물음입니다. 가브리엘 정리는 딘킨 퀴버에서 그 답이 정수의 계산 하나로 끝난다고 말합니다. 직기약 표현이 있을 수 있는 차원벡터는 이차방정식 $q_Q(x) = 1$의 $0$ 이상인 정수해이고, 그런 해 하나에 표현이 꼭 하나씩 있습니다.

왜 이차형식일까요? 반사 함자는 표현을 옮기면서 차원벡터를 꼭짓점의 반사로 옮기고, 꼭짓점의 반사는 $q_Q$의 값을 바꾸지 않습니다. [[indecomposables-over-dynkin-quivers-reach-simples|직기약 표현은 단순표현으로 내려가고]] 단순표현의 차원벡터 $e_i$에서 값은 $1$이므로, 처음부터 값이 $1$이었던 것입니다. 거꾸로 양근도 같은 길을 따라 단위벡터로 내려가므로, 그 길을 되짚어 표현을 세울 수 있습니다.

화학의 원소 주기율표에 빗대면, (3)은 원소의 목록이고 (4)는 모든 물질이 원소 몇 개씩의 모음이며 그 개수가 하나로 정해진다는 말입니다. 화합물과 다른 점은, 여기서는 모으는 방법이 직합 하나뿐이라는 것입니다.

## 증명

:::idea
존재와 유일성 모두 같은 길로 나온다. 벡터의 반사로 단위벡터까지 내려간 기록을 반사 함자로 되짚는다.
:::

:::hint
(1)은 앞 항목의 $x = s_{j_1}(\cdots s_{j_{t-1}}(e_{j_t}) \cdots)$에 티츠 형식을 쓰면 된다.
:::

:::hint
(2)의 존재에서는 양근이 벗어나기 직전까지 줄곧 $0$ 이상이라는 것이 필요하다. 어느 항목이 그것을 말하는가?
:::

:::proof
$Q$의 허용 순서 $i_1, \dots, i_\ell$을 하나 정하고 되풀이한 열을 $j_1, j_2, \dots$라 하자. [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (3)의 (i)에 의해 그 앞부분은 모두 $Q$의 싱크의 열이다.

**(1)의 증명.** $V$가 직기약 표현이고 $x = \underline{\dim}\,V$라 하자. [[indecomposables-over-dynkin-quivers-reach-simples|딘킨 퀴버의 직기약 표현은 단순표현으로 내려간다]]의 (2)에 의해 $x$는 어떤 $e_j$에 꼭짓점의 반사를 유한 번 쓴 것이다. [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)의 (ii)에 의해 반사는 $q_Q$의 값을 바꾸지 않고, 딘킨 퀴버에는 고리가 없으므로 오일러 형식과 티츠 형식의 (3)의 (ii)에 의해 $q_Q(e_j) = 1$이다. 따라서 $q_Q(x) = 1$이다. 차원벡터이므로 $x \ge 0$이다.

**(2)의 증명.** $\alpha$가 양근이라 하고 $\alpha^{[0]} = \alpha$, $\alpha^{[u]} = s_{j_u}(\alpha^{[u-1]})$로 두자. 양근은 $\alpha \ge 0$이고 $q_Q(0) = 0 \ne 1$이므로 $\alpha \ne 0$이다. [[coxeter-transformation-of-a-dynkin-quiver|퀴버의 콕세터 변환]]의 (4)의 (i)과 (ii)에 의해 $\alpha^{[t]} \ge 0$이 아닌 가장 작은 $t \ge 1$이 있고, $0 \le u \le t - 1$에서 $\alpha^{[u]}$는 양근이므로 $0$ 이상이며, $\alpha^{[t-1]} = e_{j_t}$이다. $j_1, \dots, j_t$는 싱크의 열이므로 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (iv)를 $y = \alpha$, $T = t$에 쓰면, [[reflection-functor|반사 함자]]를 되짚은 $\mathcal{R}_{j_1}^- \cdots \mathcal{R}_{j_{t-1}}^-\,\mathsf{S}_{j_t}$는 차원벡터가 $\alpha$인 $Q$의 직기약 표현이다. 유일성은 딘킨 퀴버의 직기약 표현은 단순표현으로 내려간다의 (3)이다.

**(3)의 증명.** 티츠 형식의 값이 1인 벡터와 양근의 (5)에 의해 양근은 유한 개이고 그 개수 $N$은 표와 같다. (2)의 증명에서 $k$마다 식으로 정해진 표현을 $V^{(k)}$로 잡으면 열 $V^{(1)}, \dots, V^{(N)}$을 얻는다. 이제 이런 열을 아무것이나 잡자. $V$가 직기약 표현이면 (1)에 의해 $\underline{\dim}\,V = \alpha^{(k)}$인 $k$가 있고, 양근을 한 번씩 늘어놓았으므로 하나뿐이다. (2)에 의해 $V \cong V^{(k)}$이다. $l \ne k$이면 $V$와 $V^{(l)}$의 차원벡터가 다르므로 퀴버의 표현과 사상의 (4)의 (i)에 의해 동형이 아니다.

**(4)의 증명.** 직기약가군과 직기약 표현의 (3)의 (ii)에 의해 $V$는 직기약 표현인 부분표현 $U^{(1)}, \dots, U^{(m)}$의 내부 직합이다. (3)에 의해 $U^{(r)}$은 저마다 정확히 하나의 $V^{(k)}$와 동형이다. $U^{(r)} \cong V^{(k)}$인 $r$의 개수를 $m_k$라 하면 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (2)의 (i)과 (1)의 (iii)에 의해 $V \cong \bigoplus_{k=1}^{N} (V^{(k)})^{m_k}$이고, 같은 항목의 (3)에 의해 차원벡터는 적은 것과 같다. 거꾸로 $V \cong \bigoplus_{k=1}^{N} (V^{(k)})^{m_k}$이면 퀴버의 표현의 직합의 (2)의 (iii)에 의해 $V$는 $V^{(k)}$와 동형인 부분표현 $m_k$개씩의 내부 직합이다. $V^{(1)}, \dots, V^{(N)}$은 어느 둘도 동형이 아니므로 크룰–슈미트 정리의 (4)의 (ii)에 의해 $m_k$는 $V$에서 $V^{(k)}$의 직합 중복도이고, 따라서 하나로 정해진다.

**(5)의 증명.** 딘킨 퀴버와 티츠 형식의 양의 정부호성의 (1)에 의해 $Q'$도 $\mathrm{X}_\ell$형 딘킨 퀴버이고, 오일러 형식과 티츠 형식의 (2)의 (ii)에 의해 $q_{Q'} = q_Q$이다. 따라서 $Q'$과 $Q$의 양근은 같다. (1)과 (2)를 $Q'$과 $F'$에 쓰면 직기약 표현의 차원벡터로 나타나는 것은 정확히 이 양근들이다. 양근의 정의에는 체가 나오지 않는다. (3)에 의해 $N$은 양근의 개수이므로 같다.
:::

## 예시와 반례

:::example[꼭짓점 셋을 한 줄로 이은 퀴버의 여섯 표현]
$1 \to 2 \leftarrow 3$은 $\mathrm{A}_3$형이고 $q(x) = x_1^2 + x_2^2 + x_3^2 - x_1x_2 - x_2x_3$입니다. 양근은
$$
\begin{aligned}
&(1, 0, 0),\ (0, 1, 0),\ (0, 0, 1), \\
&(1, 1, 0),\ (0, 1, 1),\ (1, 1, 1)
\end{aligned}
$$
의 여섯이고, $\tfrac{1}{2} \cdot 3 \cdot 4 = 6$과 맞습니다. 화살표를 $1 \to 2 \to 3$으로 바꾸어도 여섯 벡터는 같습니다. 표현은 달라집니다. 차원벡터가 $(1, 1, 1)$인 직기약 표현은 앞의 퀴버에서는 두 직선이 같은 직선으로 들어가는 모양이고, 뒤의 퀴버에서는 한 직선이 차례로 옮겨 가는 모양입니다.
:::

:::example[차원이 6까지 올라가는 직기약 표현]
$\mathrm{E}_8$의 꼭짓점에 $(2, 3, 4, 6, 5, 4, 3, 2)$를 놓으면 제곱의 합은
$$
\begin{aligned}
&4 + 9 + 16 + 36 \\
&\quad + 25 + 16 + 9 + 4 = 119
\end{aligned}
$$
이고, 변 $\{1, 3\}$, $\{2, 4\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 6\}$, $\{6, 7\}$, $\{7, 8\}$의 곱의 합은
$$
\begin{aligned}
&8 + 18 + 24 + 30 \\
&\quad + 20 + 12 + 6 = 118
\end{aligned}
$$
입니다. 티츠 형식의 값이 $1$이므로, 방향을 어떻게 정하고 어떤 체를 쓰더라도 이 차원벡터를 갖는 직기약 표현이 하나 있습니다. 행렬을 직접 써서 이 사실을 보이려면 크기가 $6$까지인 행렬 일곱 개를 다루어야 합니다.
:::

:::counterexample[딘킨 퀴버가 아니면 깨지는 예]
고리 하나인 퀴버에서는 $q(x) = x_1^2 - x_1^2 = 0$입니다. 그런데 $F$에서 $0$을 곱하는 사상을 놓은 표현과 $1$을 곱하는 사상을 놓은 표현은 둘 다 $1$차원이라 직기약 표현이고, 서로 동형이 아닙니다. 차원벡터에서 티츠 형식의 값은 $1$이 아니고, 차원벡터가 표현을 정하지도 않습니다.
:::

:::counterexample[차원벡터가 양근인 것만으로는 직기약이 아닌 경우]
$1 \to 2$에서 $\mathsf{S}_1 \oplus \mathsf{S}_2$의 차원벡터 $(1, 1)$은 양근이지만 이 표현은 직기약 표현이 아닙니다. (2)는 그 차원벡터를 갖는 직기약 표현이 하나 있다는 말이지, 그 차원벡터를 갖는 표현이 모두 직기약이라는 말이 아닙니다.
:::

## 확인 질문

:::check[딘킨 퀴버에서 차원벡터가 모든 꼭짓점에서 2 인 직기약 표현이 있을 수 있을까요?]
있을 수 없습니다. $x$가 모든 꼭짓점에서 $1$이면 차원벡터는 $2x$이고 $q_Q(2x) = 4q_Q(x)$입니다. $q_Q(x)$는 정수이므로 이 값은 $1$이 될 수 없고, (1)에 의해 그런 직기약 표현은 없습니다. 같은 까닭으로 모든 좌표가 $2$의 배수인 차원벡터는 직기약 표현에서 나오지 않습니다.
:::

:::check[원소가 두 개인 체 위에서는 행렬이 유한 개뿐인데, 직기약 표현의 개수가 다른 체에서보다 적어지지 않을까요?]
적어지지 않습니다. (3)의 $N$은 형만으로 정해집니다. 예를 들어 $\mathrm{D}_4$형 퀴버에는 $\mathbb{F}_2$ 위에서도, 실수체 위에서도 직기약 표현이 $4 \cdot 3 = 12$개 있습니다. 표현의 존재는 반사 함자로 핵과 몫을 잡아 얻었고, 여기에 체의 원소가 몇 개인지는 쓰이지 않습니다.
:::
