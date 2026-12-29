---
written_by: Claude
status: reviewed
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, 55–56쪽 — 문제 '세 큐비트에서 하나를 버리고 남는 것'과 같은 상태벡터(W state). 강의는 첫째 큐비트를 재고, 문제는 셋째 큐비트를 버린 밀도작용소를 구한다"
  - ref: de-wolf-quantum-computing
    loc: "Section 15.2, 식 (15.1), 129쪽 — 문제 '알아맞히는 확률의 한계'의 1과 같은 부등식과 증명의 길(맞힐 확률을 측정 작용소의 대각합으로 누른다)"
  - ref: watrous-quantum-information
    loc: "Lesson 10, 'Completely depolarizing channel', 306–307쪽 — 문제 '파울리 작용소 넷으로 지우기'의 1과 같은 사실. 307쪽에 크라우스 작용소 셋 이하로는 되지 않는다고 증명 없이 적혀 있고, 문제의 2는 유니터리 사상 둘의 경우만 증명한다"
  - ref: de-wolf-quantum-computing
    loc: "Chapter 18, Exercise 5, 161–162쪽 — 문제 '파울리 작용소 넷으로 지우기'의 1과 같은 발상(파울리 작용소 넷을 고르게 골라 쓰면 큐비트가 가려진다)"
  - ref: de-wolf-quantum-computing
    loc: "Section 18.2, 157쪽 — 문제 '두 상태벡터를 바꾸지 않는 측정'과 같은 주제(측정으로 정보를 얻으면 상태벡터가 바뀐다). 강의록은 예로 설명하고, 문제는 두 상태벡터가 전혀 바뀌지 않는 경우를 증명한다"
  - ref: watrous-quantum-information
    loc: "Lesson 12, 'Hughston–Jozsa–Wootters theorem', 360–362쪽 — 문제 '떨어진 곳에서 섞는 방법 고르기'는 이 정리에서 상태벡터가 ω_X 인 경우이다. 강의는 정제의 유일성으로 증명하고, 문제는 측정 작용소를 직접 적는다"
added: 2026-12-29
---

:::exercise[세 큐비트에서 하나를 버리고 남는 것]
$\psi = \tfrac{1}{\sqrt{3}}(e_{001} + e_{010} + e_{100})$이라 하고, $\psi\psi^*$에서 셋째 큐비트를 버린 두 큐비트의 밀도작용소를 $\rho$라 하자.

1. $\rho = \tfrac{2}{3}\beta_{10}\beta_{10}^* + \tfrac{1}{3}e_{00}e_{00}^*$임을 보여라.
2. $\rho$를 벨 기저로 잴 때 네 결과의 확률을 구하라.
3. $\rho$에서 둘째 큐비트를 더 버린 밀도작용소와 그 블로흐 벡터를 구하라.
:::

:::solution
**1.** [[bell-basis|벨 상태벡터]]의 (2)에 의해 $e_{01} + e_{10} = \sqrt{2}\,\beta_{10}$이므로
$$
\psi = \tfrac{\sqrt{2}}{\sqrt{3}}\,\beta_{10} \otimes e_0 + \tfrac{1}{\sqrt{3}}\,e_{00} \otimes e_1
$$
이다. $\beta_{10}$과 $e_{00}$은 직교하므로 이것은 앞의 두 큐비트와 셋째 큐비트로 나눈 슈미트 분해이다. [[partial-trace|부분대각합과 줄인 밀도작용소]]의 (6)의 (ii)에 의해 셋째 큐비트를 버리면 주장한 식이다.

**2.** [[density-operator|밀도작용소]]의 (2)의 (i)에 의해 결과 $(a, b)$의 확률은 $\langle \rho\beta_{ab}, \beta_{ab} \rangle$, 곧
$$
\tfrac{2}{3}|\langle \beta_{ab}, \beta_{10} \rangle|^2 + \tfrac{1}{3}|\langle \beta_{ab}, e_{00} \rangle|^2
$$
이다. $\langle \beta_{00}, e_{00} \rangle = \langle \beta_{01}, e_{00} \rangle = \tfrac{1}{\sqrt{2}}$이고 다른 두 벨 상태벡터는 $e_{00}$과 직교한다. 따라서 $(1, 0)$의 확률은 $\tfrac{2}{3}$, $(0, 0)$과 $(0, 1)$의 확률은 $\tfrac{1}{6}$씩, $(1, 1)$의 확률은 $0$이다.

**3.** $\beta_{10}$의 슈미트 계수는 $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$이므로 부분대각합과 줄인 밀도작용소의 (6)의 (ii)에 의해 $\beta_{10}\beta_{10}^*$에서 둘째 큐비트를 버리면 $\tfrac{1}{2}\mathsf{I}$이다. $e_{00}e_{00}^* = e_0e_0^* \otimes e_0e_0^*$에서 버리면 $e_0e_0^*$이다. 부분대각합은 선형사상이므로 얻는 것은
$$
\tfrac{2}{3} \cdot \tfrac{1}{2}\mathsf{I} + \tfrac{1}{3}e_0e_0^* = \tfrac{2}{3}e_0e_0^* + \tfrac{1}{3}e_1e_1^*
$$
이다. $e_0e_0^* = \tfrac{1}{2}(\mathsf{I} + \mathsf{Z})$이므로 이것은 $\tfrac{1}{2}(\mathsf{I} + \tfrac{1}{3}\mathsf{Z})$이고, [[bloch-ball|블로흐 공]]의 (1)에 의해 블로흐 벡터는 $(0, 0, \tfrac{1}{3})$이다.
:::

:::exercise[블로흐 공의 방향으로 만든 측정 작용소 족]
$K$가 유한집합이고 $(K, q)$가 이산 확률공간이며, $k \in K$마다 $n_k \in \mathbb{R}^3$이 정해져 있고 $|n_k| = 1$이라 하자. [[bloch-ball|블로흐 공]]의 기호로 $M_k = 2q(k)\,\rho_{n_k}$로 둔다.

1. $(M_k)_{k \in K}$가 큐비트의 측정 작용소 족인 것은 정확히 $\sum_{k \in K} q(k)\,n_k = (0, 0, 0)$일 때임을 보여라.
2. 1의 조건이 성립할 때, 블로흐 벡터가 $r$인 밀도작용소에서 결과 $k$의 확률은 $q(k)(1 + r \cdot n_k)$임을 보여라.
3. $K = \{1, 2, 3\}$, $q(k) = \tfrac{1}{3}$이고
   $$
   \begin{aligned}
   n_1 &= (0, 0, 1), \\
   n_2 &= \bigl(\tfrac{\sqrt{3}}{2}, 0, -\tfrac{1}{2}\bigr), \\
   n_3 &= \bigl(-\tfrac{\sqrt{3}}{2}, 0, -\tfrac{1}{2}\bigr)
   \end{aligned}
   $$
   이라 하자. 누군가 $j \in \{1, 2, 3\}$을 골라 밀도작용소 $\rho_{-n_j}$인 큐비트를 주었다. 이 측정의 결과로 $j$에 대하여 확실하게 말할 수 있는 것은 무엇인가?
:::

:::solution
**1.** 블로흐 공의 (2)에 의해 $\rho_{n_k}$는 직교사영이므로, $q(k) \ge 0$과 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (2)의 (i)에 의해 $M_k$는 양의 준정부호이다. $t = \sum_{k \in K} q(k)\,n_k$로 두면 블로흐 공의 (5)에 의해
$$
\sum_{k \in K} M_k = 2\rho_t = \mathsf{I} + t_1\mathsf{X} + t_2\mathsf{Y} + t_3\mathsf{Z}
$$
이다. [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (4)에 의해 계수는 하나로 정해지므로, 이것이 $\mathsf{I}$인 것은 정확히 $t = (0, 0, 0)$일 때이다.

**2.** 결과 $k$의 확률은 $\operatorname{tr}(M_k\rho_r) = 2q(k)\operatorname{tr}(\rho_{n_k}\rho_r)$이고, 블로흐 공의 (2)에 의해 $\operatorname{tr}(\rho_{n_k}\rho_r) = \tfrac{1}{2}(1 + r \cdot n_k)$이다.

**3.** $n_1 + n_2 + n_3 = (0, 0, 0)$이므로 1의 조건이 성립한다. $j \ne k$이면 $n_j \cdot n_k = -\tfrac{1}{2}$이다. 실제로 $n_1 \cdot n_2 = n_1 \cdot n_3 = -\tfrac{1}{2}$이고 $n_2 \cdot n_3 = -\tfrac{3}{4} + \tfrac{1}{4} = -\tfrac{1}{2}$이다. $\rho_{-n_j}$에서 결과 $k$의 확률은 2에 의해
$$
\tfrac{1}{3}(1 - n_j \cdot n_k) =
\begin{cases} 0 & (k = j), \\ \tfrac{1}{2} & (k \ne j) \end{cases}
$$
이다. 따라서 결과가 $k$이면 $j \ne k$라고 확실하게 말할 수 있다. 어느 것인지는 알 수 없지만, 어느 하나가 아니라는 것은 틀림없이 안다.
:::

:::exercise[알아맞히는 확률의 한계]
$X$가 레지스터이고 $A$가 공집합이 아닌 유한집합이며 $a \in A$마다 $X$의 밀도작용소 $\rho_a$가 정해져 있다고 하자. $a$를 확률 $|A|^{-1}$씩으로 골라 $\rho_a$를 받고, $X$의 측정 작용소 족 $(M_a)_{a \in A}$로 재어 나온 결과를 답으로 한다. 맞힐 확률은 $|A|^{-1}\sum_{a \in A} \operatorname{tr}(M_a\rho_a)$이다.

1. 맞힐 확률이 $|X|\,|A|^{-1}$ 이하임을 보여라.
2. 앞 문제 '블로흐 공의 방향으로 만든 측정 작용소 족'의 3의 $n_1$, $n_2$, $n_3$에 대하여 $\rho_k = \rho_{n_k}$라 하자. 그 문제의 $(M_k)$를 쓰면 1의 한계에 이름을 보여라.
3. 2에서 큐비트의 사영 측정 $(P_1, P_2, P_3)$으로만 재면 맞힐 확률이 $\tfrac{1}{3}\bigl(1 + \tfrac{\sqrt{3}}{2}\bigr)$ 이하이고, 따라서 1의 한계에 이르지 못함을 보여라.
:::

:::solution
**1.** $\rho$가 $X$의 밀도작용소이면 [[density-operator|밀도작용소]]의 (1)의 (ii)에 의해 정규직교 기저 족 $(b_j)_{j \in J}$와 이산 확률공간 $(J, \lambda)$가 있어 $\rho = \sum_{j \in J} \lambda(j)\,b_jb_j^*$이다. $\mathsf{I} = \sum_{j \in J} b_jb_j^*$이므로
$$
\mathsf{I} - \rho = \sum_{j \in J} (1 - \lambda(j))\,b_jb_j^*
$$
이고, $\lambda(j) \le 1$이므로 이것은 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (1)에 의해 양의 준정부호이다. 같은 항목의 (4)의 (iii)에 의해 $\operatorname{tr}(M_a(\mathsf{I} - \rho_a)) \ge 0$, 곧 $\operatorname{tr}(M_a\rho_a) \le \operatorname{tr} M_a$이다. 모두 더하면
$$
\begin{aligned}
\sum_{a \in A} \operatorname{tr}(M_a\rho_a) &\le \sum_{a \in A} \operatorname{tr} M_a \\
&= \operatorname{tr} \mathsf{I} = |X|
\end{aligned}
$$
이다. $|A|$로 나누면 된다.

**2.** 앞 문제의 2에 의해 $\rho_{n_k}$에서 결과 $k$의 확률은 $\tfrac{1}{3}(1 + n_k \cdot n_k) = \tfrac{2}{3}$이다. 맞힐 확률은 세 값의 평균 $\tfrac{2}{3}$이고, $|X|\,|A|^{-1} = \tfrac{2}{3}$이다.

**3.** 세 직교사영의 대각합의 합은 $2$이고, [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (iii)에 의해 각 대각합은 상의 차원이다. 그러므로 하나가 $\mathsf{I}$이고 나머지가 $o$이거나, 둘은 상의 차원이 $1$이고 나머지 하나는 $o$이다.

앞의 경우에 맞힐 확률은 $\tfrac{1}{3}\operatorname{tr} \rho_{n_k} = \tfrac{1}{3}$이다. 뒤의 경우에 상의 차원이 $1$인 것을 $P_j$, $P_k$($j \ne k$)라 하자. $P_j$는 단위벡터 $\varphi$의 $\varphi\varphi^*$이므로 [[bloch-ball|블로흐 공]]의 (4)에 의해 $|m| = 1$인 $m$이 있어 $P_j = \rho_m$이고, (2)에 의해 $P_k = \mathsf{I} - \rho_m = \rho_{-m}$이다. 맞힐 확률은 블로흐 공의 (2)에 의해
$$
\begin{aligned}
&\tfrac{1}{3}\bigl(\operatorname{tr}(\rho_m\rho_{n_j}) + \operatorname{tr}(\rho_{-m}\rho_{n_k})\bigr) \\
&\quad = \tfrac{1}{3}\bigl(1 + \tfrac{1}{2}\,m \cdot (n_j - n_k)\bigr)
\end{aligned}
$$
이다. $|n_j - n_k|^2 = 1 + 1 - 2 \cdot \bigl(-\tfrac{1}{2}\bigr) = 3$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $m \cdot (n_j - n_k) \le \sqrt{3}$이다. 따라서 두 경우 모두 맞힐 확률은 $\tfrac{1}{3}\bigl(1 + \tfrac{\sqrt{3}}{2}\bigr)$ 이하이고, $\tfrac{\sqrt{3}}{2} < 1$이므로 이것은 $\tfrac{2}{3}$보다 작다.
:::

:::exercise[파울리 작용소 넷으로 지우기]
1. $\rho$가 큐비트의 밀도작용소이면
   $$
   \tfrac{1}{4}(\rho + \mathsf{X}\rho\mathsf{X} + \mathsf{Y}\rho\mathsf{Y} + \mathsf{Z}\rho\mathsf{Z}) = \tfrac{1}{2}\mathsf{I}
   $$
   임을 보여라.
2. $U_1$, $U_2$가 큐비트의 유니터리 사상이고 $q_1$, $q_2$가 합이 $1$인 $0$ 이상의 실수이면, 다음을 만족하는 큐비트의 상태벡터 $\psi$가 있음을 보여라.
   $$
   \begin{aligned}
   &q_1U_1\psi\psi^*U_1^* + q_2U_2\psi\psi^*U_2^* \\
   &\quad \ne \tfrac{1}{2}\mathsf{I}
   \end{aligned}
   $$
:::

:::solution
**1.** $\rho$의 블로흐 벡터를 $r = (r_1, r_2, r_3)$이라 하자. [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)과 (2)에 의해 $P$, $Q$가 파울리 작용소이면 $PQP$는 $P = Q$일 때 $Q$이고 $P \ne Q$일 때 $-Q$이다. 따라서 네 항의 블로흐 벡터는 차례로
$$
\begin{aligned}
&(r_1, r_2, r_3), & &(r_1, -r_2, -r_3), \\
&(-r_1, r_2, -r_3), & &(-r_1, -r_2, r_3)
\end{aligned}
$$
이고 평균은 $(0, 0, 0)$이다. [[bloch-ball|블로흐 공]]의 (5)에 의해 왼쪽은 $\rho_{(0, 0, 0)} = \tfrac{1}{2}\mathsf{I}$이다.

**2.** 모든 상태벡터 $\psi$에서 등호가 성립한다고 하자. $\psi$를 정하고 $(U_1\psi)(U_1\psi)^*$와 $(U_2\psi)(U_2\psi)^*$의 블로흐 벡터를 $n$, $n'$이라 하면 블로흐 공의 (4)에 의해 $|n| = |n'| = 1$이다. $\tfrac{1}{2}\mathsf{I} = \rho_{(0, 0, 0)}$이므로 블로흐 공의 (5)와 (1)에 의해 $q_1n + q_2n' = (0, 0, 0)$이다. $q_1n = -q_2n'$의 길이를 견주면 $q_1 = q_2$이고, 합이 $1$이므로 둘 다 $\tfrac{1}{2}$이며 $n' = -n$이다. 블로흐 공의 (4)의 (ii)에 의해 $\langle U_1\psi, U_2\psi \rangle = 0$이다.

이것이 모든 상태벡터 $\psi$에서 성립한다. $W = U_2^*U_1$로 두면 $\langle W\psi, \psi \rangle = \langle U_1\psi, U_2\psi \rangle = 0$이다. $W$는 유니터리 사상이고, [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 고윳값 $\lambda$를 가지며, [[unitary-map|유니터리 사상]]의 (10)에 의해 $|\lambda| = 1$이다. $\psi$를 $\lambda$에 속하는 고유벡터인 상태벡터로 잡으면 $\langle W\psi, \psi \rangle = \lambda \ne 0$이므로 모순이다.
:::

:::exercise[두 상태벡터를 바꾸지 않는 측정]
$(K_a)_{a \in A}$가 $X$에서 $X$로의 크라우스 족이고 $u$, $v$가 $X$의 상태벡터라 하자. $uu^*$를 재든 $vv^*$를 재든, 확률이 $0$보다 큰 모든 결과에서 측정 뒤 밀도작용소가 재기 전과 같다고 하자.

1. $\langle u, v \rangle \ne 0$이면 모든 결과 $a$의 확률이 $uu^*$와 $vv^*$에서 같음을 보여라. 곧 이 측정으로는 $u$와 $v$를 조금도 구별할 수 없다.
2. $\langle u, v \rangle = 0$이면 1의 결론이 거짓일 수 있음을 예로 보여라.
:::

:::solution
**1.** 먼저 $a \in A$마다 $K_au = \alpha_au$인 복소수 $\alpha_a$가 있다. [[general-measurement|일반 측정과 크라우스 족]]의 (1)의 (ii)에 의해 $uu^*$에서 결과 $a$의 확률은 $\lVert K_au \rVert^2$이다. 이것이 $0$이면 $K_au = 0$이므로 $\alpha_a = 0$으로 둔다. $0$보다 크면 측정 뒤 밀도작용소는 $\lVert K_au \rVert^{-1}K_au$의 밀도작용소이고 가정에 의해 $uu^*$와 같으므로, [[density-operator|밀도작용소]]의 (4)의 (ii)에 의해 두 상태벡터는 전역 위상만 다르다. 곧 $K_au$는 $u$의 스칼라배이다. 같은 이유로 $K_av = \beta_av$인 복소수 $\beta_a$가 있다. 두 확률은 $|\alpha_a|^2$과 $|\beta_a|^2$이다.

$\sum_{a \in A} K_a^*K_a = \mathsf{I}$이므로
$$
\begin{aligned}
\langle u, v \rangle &= \sum_{a \in A} \langle K_au, K_av \rangle \\
&= \Bigl(\sum_{a \in A} \alpha_a\overline{\beta_a}\Bigr)\langle u, v \rangle
\end{aligned}
$$
이고, $\langle u, v \rangle \ne 0$이므로 $\sum_{a \in A} \alpha_a\overline{\beta_a} = 1$이다. 확률의 합은 $1$이므로 $\sum_{a \in A} |\alpha_a|^2 = \sum_{a \in A} |\beta_a|^2 = 1$이다. 따라서
$$
\begin{aligned}
&\sum_{a \in A} |\alpha_a - \beta_a|^2 \\
&\quad = 1 + 1 - 2\operatorname{Re}\sum_{a \in A} \alpha_a\overline{\beta_a} = 0
\end{aligned}
$$
이고, 모든 $a$에서 $\alpha_a = \beta_a$이다. 두 확률 $|\alpha_a|^2$과 $|\beta_a|^2$이 같다.

**2.** 큐비트에서 $u = e_0$, $v = e_1$이고 크라우스 족이 $(e_0e_0^*, e_1e_1^*)$이면, $e_0e_0^*$에서는 확률 $1$로 결과 $0$이 나오고 $e_1e_1^*$에서는 확률 $1$로 결과 $1$이 나온다. 두 경우 모두 측정 뒤 밀도작용소는 재기 전과 같다. 가정은 성립하지만 두 상태벡터는 확률 $1$로 구별된다.
:::

:::exercise[떨어진 곳에서 섞는 방법 고르기]
$X$가 레지스터이고, 두 사람이 $X \times X$의 상태벡터 $\omega_X$의 레지스터를 하나씩 나누어 가졌다. $K$가 유한집합, $(K, q)$가 이산 확률공간이고 $v_k$($k \in K$)가 $X$의 상태벡터이며
$$
\sum_{k \in K} q(k)\,v_kv_k^* = |X|^{-1}\mathsf{I}
$$
라 하자. $k \in K$마다 $L_k = \sqrt{|X|\,q(k)}\;\overline{v_k}\,(\overline{v_k})^*$로 둔다.

1. $(L_k)_{k \in K}$가 $X$에서 $X$로의 크라우스 족임을 보여라.
2. 둘째 사람이 자기 레지스터를 $(L_k)_{k \in K}$로 재면 결과 $k$의 확률은 $q(k)$이고, $q(k) > 0$일 때 첫째 사람의 레지스터로 줄인 측정 뒤 밀도작용소는 $v_kv_k^*$임을 보여라.
3. 큐비트에서 둘째 사람이 이 방법으로 첫째 사람 쪽에 '$e_0$과 $e_1$을 반씩 섞은 것'이나 '$\tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 $\tfrac{1}{\sqrt{2}}(e_0 - e_1)$을 반씩 섞은 것' 가운데 하나를 골라 만든다. 첫째 사람은 둘째 사람의 결과를 듣지 않고도 어느 쪽을 골랐는지 알 수 있는가?
:::

:::solution
**1.** $w_k = \overline{v_k}$도 단위벡터이므로 $w_kw_k^*$는 직교사영이고 $L_k^*L_k = |X|\,q(k)\,w_kw_k^*$이다. $w_kw_k^*$의 $(x, y)$ 성분 $\overline{v_k(x)}\,v_k(y)$는 $v_kv_k^*$의 $(x, y)$ 성분의 켤레이다. 가정의 식에서 양변의 성분마다 켤레를 잡으면
$$
\sum_{k \in K} q(k)\,w_kw_k^* = |X|^{-1}\mathsf{I}
$$
이고, $|X|$를 곱하면 $\sum_{k \in K} L_k^*L_k = \mathsf{I}$이다.

**2.** $(w_kw_k^*)e_x = \overline{w_k(x)}\,w_k = v_k(x)\,\overline{v_k}$이므로
$$
\begin{aligned}
&(\mathsf{I} \otimes w_kw_k^*)\,\omega_X \\
&\quad = |X|^{-1/2}\sum_{x \in X} v_k(x)\,e_x \otimes \overline{v_k} \\
&\quad = |X|^{-1/2}\,v_k \otimes \overline{v_k}
\end{aligned}
$$
이다. 따라서 $(\mathsf{I} \otimes L_k)\,\omega_X = \sqrt{q(k)}\;v_k \otimes \overline{v_k}$이다. [[general-measurement|일반 측정과 크라우스 족]]의 (5)의 (i)에서 두 자리의 역할을 바꾸면 $(\mathsf{I} \otimes L_k)_{k \in K}$는 크라우스 족이고, (1)의 (ii)에 의해 결과 $k$의 확률은 $q(k)$이다. $q(k) > 0$이면 측정 뒤 상태벡터는 $v_k \otimes \overline{v_k}$이고, [[partial-trace|부분대각합과 줄인 밀도작용소]]의 (6)의 (iii)에 의해 첫째 레지스터로 줄인 밀도작용소는 $v_kv_k^*$이다.

**3.** 알 수 없다. 두 정규직교 기저를 반씩 섞은 것은 [[density-operator|밀도작용소]]의 (6)에 의해 모두 $\tfrac{1}{2}\mathsf{I}$이므로 둘 다 2의 방법으로 만들 수 있다. [[no-signalling-theorem|신호 불가능 정리]]의 (1)에서 두 사람의 역할을 바꾸면, 둘째 사람이 어느 크라우스 족으로 재든 결과를 듣지 않은 첫째 사람의 밀도작용소는 재기 전과 같은 $\tfrac{1}{2}\mathsf{I}$이다. 첫째 사람이 자기 레지스터만 재어 얻는 확률은 이 밀도작용소로 정해지므로 두 경우가 똑같다. 둘째 사람이 결과 $k$를 알려 주면 첫째 사람은 자기 상태벡터가 $v_k$임을 안다.
:::

:::exercise[셋째 큐비트와 나눌 수 없는 얽힘]
$X$, $Y$, $Z$가 레지스터이고 $\rho$가 $X \times Y \times Z$의 밀도작용소라 하자. $\psi$는 $X \times Y$의 상태벡터이고 $\operatorname{tr}_Z \rho = \psi\psi^*$이다.

1. $\rho$의 정제를 하나 잡아서 $\rho = \psi\psi^* \otimes \tau$인 $Z$의 밀도작용소 $\tau$가 있음을 보여라.
2. $X$, $Y$, $Z$가 큐비트이고 $\psi = \beta_{00}$이면 $\operatorname{tr}_Y \rho = \tfrac{1}{2}\mathsf{I} \otimes \tau$임을 보여라. 이것으로 $\operatorname{tr}_Z \rho$와 $\operatorname{tr}_Y \rho$가 모두 $\beta_{00}\beta_{00}^*$인 세 큐비트의 밀도작용소 $\rho$가 없음을 보여라.
:::

:::solution
**1.** $W$를 $|W| \ge |X \times Y \times Z|$인 레지스터라 하면 [[purification-of-a-density-operator|정제]]의 (1)에 의해 $\rho$의 정제 $\chi \in \mathbb{C}^{X \times Y \times Z \times W}$가 있다. 곧 $\operatorname{tr}_W(\chi\chi^*) = \rho$이다. $X \times Y$를 하나의 레지스터로 묶고 [[partial-trace|부분대각합과 줄인 밀도작용소]]의 (7)의 (i)을 쓰면
$$
\begin{aligned}
\operatorname{tr}_{Z \times W}(\chi\chi^*) &= \operatorname{tr}_Z(\operatorname{tr}_W(\chi\chi^*)) \\
&= \operatorname{tr}_Z \rho = \psi\psi^*
\end{aligned}
$$
이다. 따라서 $\chi$는 $(X \times Y) \times (Z \times W)$에서 순수한 밀도작용소 $\psi\psi^*$의 정제이기도 하다. 정제의 (4)에 의해 $Z \times W$의 상태벡터 $v$가 있어 $\chi = \psi \otimes v$이다.

그러면 $\chi\chi^* = \psi\psi^* \otimes vv^*$이다. $\tau = \operatorname{tr}_W(vv^*)$로 두자. 부분대각합과 줄인 밀도작용소의 (5)의 (i)에 의해 $\tau$는 $Z$의 밀도작용소이다. $vv^*$를 $C \otimes D$($C \in L(\mathbb{C}^Z, \mathbb{C}^Z)$, $D \in L(\mathbb{C}^W, \mathbb{C}^W)$) 꼴의 작용소들의 합으로 쓰면, 같은 항목의 (1)에 의해 각 항에서
$$
\begin{aligned}
&\operatorname{tr}_W(\psi\psi^* \otimes C \otimes D) \\
&\quad = (\operatorname{tr} D)\,\psi\psi^* \otimes C \\
&\quad = \psi\psi^* \otimes \operatorname{tr}_W(C \otimes D)
\end{aligned}
$$
이다. 더하면 $\rho = \operatorname{tr}_W(\chi\chi^*) = \psi\psi^* \otimes \tau$이다. ($vv^*$를 그렇게 쓸 수 있는 것은 $e_{(z, w)}e_{(z', w')}^* = e_ze_{z'}^* \otimes e_we_{w'}^*$이고 모든 작용소가 이런 작용소들의 일차결합이기 때문이다.)

**2.** 1과 같이 $\beta_{00}\beta_{00}^*$를 $C \otimes D$ 꼴의 합으로 쓰고 부분대각합과 줄인 밀도작용소의 (7)의 (ii)를 항마다 쓰면
$$
\operatorname{tr}_Y(\beta_{00}\beta_{00}^* \otimes \tau) = \operatorname{tr}_Y(\beta_{00}\beta_{00}^*) \otimes \tau
$$
이다. $\beta_{00}$의 슈미트 계수는 $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$이므로 같은 항목의 (6)의 (ii)에 의해 오른쪽은 $\tfrac{1}{2}\mathsf{I} \otimes \tau$이다.

이것이 $\beta_{00}\beta_{00}^*$라고 하자. 이 밀도작용소는 순수하므로 [[density-operator|밀도작용소]]의 (4)의 (i)에 의해 제곱의 대각합이 $1$이다. 그런데
$$
\begin{aligned}
&\operatorname{tr}\bigl((\tfrac{1}{2}\mathsf{I} \otimes \tau)(\tfrac{1}{2}\mathsf{I} \otimes \tau)\bigr) \\
&\quad = \operatorname{tr}(\tfrac{1}{4}\mathsf{I}) \cdot \operatorname{tr}(\tau\tau) \\
&\quad = \tfrac{1}{2}\operatorname{tr}(\tau\tau) \le \tfrac{1}{2}
\end{aligned}
$$
이므로 모순이다. 첫째 큐비트가 둘째 큐비트와 $\beta_{00}$을 이루고 있으면 셋째 큐비트와도 $\beta_{00}$을 이룰 수는 없다.
:::
