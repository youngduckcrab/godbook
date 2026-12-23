---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Problems, alg-NT/galois.tex:613 — 문제 'X³ − 3X + 1 의 근을 붙인 체의 프로베니우스 원소'의 1과 같은 발상(차수가 3인 갈루아 수체의 예)"
added: 2026-12-23
---

:::exercise[X³ − 3X + 1 의 근을 붙인 체의 프로베니우스 원소]
복소수 $\gamma$가 $g = X^3 - 3X + 1$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이고 $\Delta_K = 81$이다. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $\gamma^2 - 2$가 $g^{\iota}$의 근임을 보이고, $K$가 갈루아 수체이며 $\sigma(\gamma) = \gamma^2 - 2$인 $\sigma$가 갈루아 군을 생성함을 보여라. $\sigma^2(\gamma)$를 $1, \gamma, \gamma^2$으로 써라.
2. $\operatorname{Frob}_2$, $\operatorname{Frob}_5$, $\operatorname{Frob}_7$을 $\sigma$의 거듭제곱으로 써라.
3. $17$과 $19$는 $K$에서 완전히 갈라짐을 보여라.
4. $3$ 위의 소 아이디얼의 분해군과 관성군을 구하여라.
:::

:::solution
**1.** $\gamma^3 - 3\gamma = -1$이므로 $\beta = \gamma^2 - 2$에 대하여
$$
\begin{aligned}
\beta^3 - 3\beta + 1 &= \gamma^6 - 6\gamma^4 + 9\gamma^2 - 1 \\
&= (\gamma^3 - 3\gamma)^2 - 1 = 0
\end{aligned}
$$
이다. $1, \gamma, \gamma^2$은 $K$의 기저이므로 $\beta \ne \gamma$이다. $g$의 세 근의 합은 $0$이므로 나머지 근은 $-\gamma - \beta = 2 - \gamma - \gamma^2$이고 이것도 $K$에 속한다. [[galois-number-field|갈루아 수체]]의 (2)의 (마)에 의해 $K$는 갈루아 수체이고, 갈루아 군 $G$의 원소는 $3$개이다. $\gamma$를 $\beta$로 보내는 매장이 있으므로 $\sigma \in G$가 있고 $\sigma \ne i_K$이다. $|G| = 3$이 소수이므로 $\sigma$는 $G$를 생성한다. $\gamma$, $\sigma(\gamma)$, $\sigma^2(\gamma)$는 서로 다른 세 근이므로 $\sigma^2(\gamma) = 2 - \gamma - \gamma^2$이다.

**2.** $2$, $5$, $7$은 $81$을 나누지 않으므로 분기하지 않는다. $\tau \in G$이고 $\tau(\gamma) - \gamma^p \in \iota(p)\mathcal{O}_K$라 하자. $G$가 아벨군이므로 $\rho \in G$마다 $\tau(\rho(\gamma)) - \rho(\gamma)^p = \rho(\tau(\gamma) - \gamma^p)$이다. 곧 $\tau(\rho(\gamma)) - \rho(\gamma)^p \in \iota(p)\mathcal{O}_K$이므로 $g^{\iota}$의 모든 근 $\alpha$에서 $\tau(\alpha) - \alpha^p \in \iota(p)\mathcal{O}_K$이다. 근의 차의 제곱을 모두 곱하면 $81$이므로 $p \ne 3$이면 $p$ 위의 소 아이디얼에 근의 차가 속하지 않는다. 따라서 [[frobenius-element|프로베니우스 원소]]의 (6)에 의해 $\tau = \operatorname{Frob}_p$이다. 이제 $\gamma^p$을 셈하면 된다. $\gamma^3 = 3\gamma - 1$에서
$$
\begin{aligned}
\gamma^5 &= -\gamma^2 + 9\gamma - 3, \\
\gamma^7 &= -6\gamma^2 + 28\gamma - 9
\end{aligned}
$$
이다.

- $\sigma(\gamma) - \gamma^2 = -2 \in \iota(2)\mathcal{O}_K$이므로 $\operatorname{Frob}_2 = \sigma$이다.
- $\sigma^2(\gamma) - \gamma^5 = 5 - 10\gamma \in \iota(5)\mathcal{O}_K$이므로 $\operatorname{Frob}_5 = \sigma^2$이다.
- $\sigma(\gamma) - \gamma^7 = 7 - 28\gamma + 7\gamma^2 \in \iota(7)\mathcal{O}_K$이므로 $\operatorname{Frob}_7 = \sigma$이다.

**3.** $g(7) = 343 - 21 + 1 = 323 = 17 \cdot 19$이다. 따라서 $p = 17$과 $p = 19$에서 모두 $[7]$은 $g^{\rho}$의 근이고, [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (4)의 (iv)에 의해 $f_P = 1$인 $p$ 위의 소 아이디얼 $P$가 있다. $p \nmid 81$이므로 $e_P = 1$이다. [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 (5)의 (i)에 의해 $p$는 완전히 갈라진다. 근 하나를 찾은 것으로 충분하다.

**4.** $3 \mid 81$이므로 $3$은 분기한다. $n = 3$이 소수이므로 같은 항목의 (5)의 (iv)에 의해 $e = 3$, $f = g = 1$이다. $P$가 $3$ 위의 하나뿐인 소 아이디얼이면 [[decomposition-group|분해군과 관성군]]의 (4)에 의해 $\mathsf{D}_P = G$이고, [[decomposition-group-maps-onto-residue-galois-group|분해군에서 잔류체의 자기동형군으로 가는 준동형]]의 (4)에 의해 $|\mathsf{I}_P| = 3$이므로 $\mathsf{I}_P = G$이다.
:::

:::exercise[두 갈루아 부분체로 생성한 체]
$K$가 갈루아 수체이고 $M_1$, $M_2$가 갈루아 수체인 $K$의 부분체이며, $M_1$과 $M_2$를 모두 포함하는 $K$의 부분체는 $K$뿐이라 하자. $p$는 소수이고 $Q$는 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼이며 $P_1 = Q \cap M_1$, $P_2 = Q \cap M_2$이다.

1. $\sigma \in \operatorname{Aut}(K)$가 $M_1$과 $M_2$의 원소를 모두 고정하면 $\sigma = i_K$임을 보여라.
2. $p$가 $M_1$과 $M_2$에서 분기하지 않으면 $K$에서도 분기하지 않음을 보여라.
3. $p$가 $M_1$과 $M_2$에서 완전히 갈라지면 $K$에서도 완전히 갈라짐을 보여라.
4. $p$가 $K$에서 분기하지 않으면 $f_Q$는 $f_{P_1}$과 $f_{P_2}$의 최소공배수임을 보여라.
:::

:::solution
**1.** $\sigma$가 고정하는 원소 전체는 $K$의 부분체이고([[fixed-field|고정체]]의 (1)) $M_1$과 $M_2$를 포함하므로 $K$이다.

**2.** $\sigma \in \mathsf{I}_Q$라 하고 $j$가 $1$이거나 $2$라 하자. [[galois-number-field|갈루아 수체]]의 (4)에 의해 $\sigma|_{M_j}$는 $M_j$의 갈루아 군의 원소이다. $x \in \mathcal{O}_{M_j}$이면 $\sigma(x) - x$는 $Q$에도 $M_j$에도 속하므로 $P_j$에 속한다. 따라서 $\sigma|_{M_j} \in \mathsf{I}_{P_j}$이다. $p$가 $M_j$에서 분기하지 않으므로 [[decomposition-group-maps-onto-residue-galois-group|분해군에서 잔류체의 자기동형군으로 가는 준동형]]의 (5)에 의해 $\sigma|_{M_j}$는 항등함수이다. $j = 1$과 $j = 2$에서 모두 그러하므로 1에 의해 $\sigma = i_K$이다. 곧 $\mathsf{I}_Q = \{i_K\}$이고, 같은 (5)에 의해 $p$는 $K$에서 분기하지 않는다.

**3.** $\sigma \in \mathsf{D}_Q$라 하자. $\sigma(Q) = Q$이고 $\sigma(M_j) = M_j$이므로 $\sigma(P_j) = P_j$이다. 곧 $\sigma|_{M_j} \in \mathsf{D}_{P_j}$이다. $p$가 $M_j$에서 완전히 갈라지므로 [[decomposition-group|분해군과 관성군]]의 (4)에 의해 $\sigma|_{M_j}$는 항등함수이다. 1에 의해 $\sigma = i_K$이고, $\mathsf{D}_Q = \{i_K\}$이므로 $p$는 $K$에서 완전히 갈라진다.

**4.** [[frobenius-in-subfields|부분체의 소 아이디얼과 프로베니우스 원소의 제한]]의 (2)와 (3)에 의해 $p$는 $M_j$에서 분기하지 않고 $\operatorname{Frob}_Q|_{M_j} = \operatorname{Frob}_{P_j}$이다. 자연수 $k$에 대하여 1에 의해 $(\operatorname{Frob}_Q)^k = i_K$인 것은 $(\operatorname{Frob}_{P_1})^k$과 $(\operatorname{Frob}_{P_2})^k$이 모두 항등함수인 것과 같다. [[frobenius-element|프로베니우스 원소]]의 (2)에 의해 세 원소의 위수는 $f_Q$, $f_{P_1}$, $f_{P_2}$이다. 그러므로 $f_Q \mid k$인 것은 $f_{P_1} \mid k$이고 $f_{P_2} \mid k$인 것과 같고, $f_Q$는 두 수의 [[least-common-multiple|최소공배수]]이다.
:::

:::exercise[√−3 과 √13 을 붙인 체에서 2, 3, 13]
$K = \iota(\mathbb{Q})(\sqrt{-3}, \sqrt{13})$이라 하자. $K$는 차수가 $4$인 갈루아 수체이고, 갈루아 군 $G$의 원소는 $\sqrt{-3}$과 $\sqrt{13}$의 부호를 바꾸는지로 정해지는 넷이다.

1. $K$에서 분기하는 소수는 $3$과 $13$뿐임을 보여라.
2. $2$는 $\iota(\mathbb{Q})(\sqrt{-3})$과 $\iota(\mathbb{Q})(\sqrt{13})$에서 모두 관성이지만 $\iota(2)\mathcal{O}_K$는 소 아이디얼이 아님을 보이고, $2$ 위의 소 아이디얼의 개수와 잔류 차수를 구하여라.
3. $Q$가 $3$ 위의 소 아이디얼일 때 $\mathsf{D}_Q$와 $\mathsf{I}_Q$를 구하고, 공통값 $e$, $f$, $g$를 구하여라.
4. $13$에 대하여 같은 것을 구하여라.
:::

:::solution
$M_1 = \iota(\mathbb{Q})(\sqrt{-3})$, $M_2 = \iota(\mathbb{Q})(\sqrt{13})$으로 두면 앞 문제의 가정이 성립한다. $-3 \equiv 13 \equiv 1 \pmod 4$이므로 두 판별식은 $-3$과 $13$이다.

**1.** $p$가 $3$도 $13$도 아니면 $p$는 $M_1$과 $M_2$에서 분기하지 않으므로 앞 문제의 2에 의해 $K$에서도 분기하지 않는다. $3$은 $M_1$에서, $13$은 $M_2$에서 분기하므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (5)의 (iii)에 의해 $K$에서도 분기한다.

**2.** $-3 \equiv 5 \pmod 8$이고 $13 \equiv 5 \pmod 8$이므로 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (6)에 의해 $2$는 두 체에서 관성이고, 두 체에서 잔류 차수는 $2$이다. $2$는 $K$에서 분기하지 않으므로 앞 문제의 4에 의해 $K$에서의 잔류 차수는 $2$와 $2$의 최소공배수 $2$이다. $e = 1$, $f = 2$이고 $efg = 4$이므로 $2$ 위의 소 아이디얼은 $g = 2$개이다. 따라서 $\iota(2)\mathcal{O}_K$는 소 아이디얼이 아니다.

**3.** $13 \equiv 1 \pmod 3$이므로 $13$은 법 $3$의 이차잉여이고, $3$은 $M_2$에서 갈라진다. $\sigma \in \mathsf{D}_Q$이면 $\sigma|_{M_2} \in \mathsf{D}_{Q \cap M_2}$이고 뒤의 군은 $M_2$의 항등함수뿐이므로 $\sigma(\sqrt{13}) = \sqrt{13}$이다. 한편 $3$은 $K$에서 분기하므로 $\mathsf{I}_Q \ne \{i_K\}$이다([[decomposition-group-maps-onto-residue-galois-group|분해군에서 잔류체의 자기동형군으로 가는 준동형]]의 (5)). $\mathsf{I}_Q \subseteq \mathsf{D}_Q$이고 $\sqrt{13}$을 고정하는 $G$의 원소는 둘뿐이므로
$$
\mathsf{D}_Q = \mathsf{I}_Q = \{i_K, \sigma_1\}
$$
이다. $\sigma_1$은 $\sqrt{13}$을 고정하고 $\sqrt{-3}$의 부호를 바꾸는 원소이다. $e = |\mathsf{I}_Q| = 2$, $ef = |\mathsf{D}_Q| = 2$이므로 $f = 1$이고 $g = 2$이다.

**4.** $6^2 = 36 \equiv -3 \pmod{13}$이므로 $13$은 $M_1$에서 갈라진다. $M_1$과 $M_2$의 구실을 바꾸어 3의 논법을 쓰면 $13$ 위의 소 아이디얼 $Q$에서 $\mathsf{D}_Q = \mathsf{I}_Q = \{i_K, \sigma_2\}$이고 $e = 2$, $f = 1$, $g = 2$이다. $\sigma_2$는 $\sqrt{-3}$을 고정하고 $\sqrt{13}$의 부호를 바꾸는 원소이다.
:::

:::exercise[X³ + X + 1 의 근을 모두 붙인 체]
$g = X^3 + X + 1$이고 $\gamma_1, \gamma_2, \gamma_3$이 $g^{\iota}$의 $\mathbb{C}$ 안의 세 근이며 $L = \iota(\mathbb{Q})(\gamma_1, \gamma_2, \gamma_3)$, $G$가 $L$의 갈루아 군이라 하자. $\iota(\mathbb{Q})(\gamma_1)$은 차수가 $3$이고 판별식이 $-31$인 수체이다.

1. $|G| = 6$이고 $G$의 원소가 세 근의 치환을 모두 준다는 것과 $\sqrt{-31} \in L$임을 보여라.
2. $p \ne 31$이 소수이고 $Q$가 $p$ 위의 $\mathcal{O}_L$의 소 아이디얼이라 하자. $\operatorname{Frob}_Q$가 고정하는 근의 개수는 $\mathbb{Z}_p$에서 $g^{\rho}$의 근의 개수와 같음을 보여라.
3. $p = 2, 3, 47$일 때 $p$ 위의 $\mathcal{O}_L$의 소 아이디얼의 개수와 잔류 차수를 구하여라. $g(25)$, $g(34)$, $g(35)$는 $47$의 배수이다.
4. $\mathbb{Z}_{31}[X]$에서 $g^{\rho} = (X - 3)(X - 14)^2$이다. $31$ 위의 소 아이디얼 $Q$에서 $\mathsf{D}_Q$와 $\mathsf{I}_Q$의 위수를 구하고, 공통값 $e$, $f$, $g$를 구하여라.
:::

:::solution
**1.** $M = \iota(\mathbb{Q})(\gamma_1)$의 판별식이 음수이므로 매장의 유형은 $(1, 1)$이고, [[galois-number-field|갈루아 수체]]의 (6)에 의해 $M$은 갈루아 수체가 아니다. $L$은 같은 항목의 (5)에 의해 갈루아 수체이므로 $L \ne M$이고, $|G| = [L : \iota(\mathbb{Q})] = 3[L : M] \ge 6$이다. $\sigma \in G$는 세 근을 서로 옮기고 $\gamma_1, \gamma_2, \gamma_3$에서의 값으로 정해지므로, 서로 다른 $\sigma$는 서로 다른 치환을 준다. 세 원소의 치환은 $6$개이므로 $|G| = 6$이고 모든 치환이 나온다.

$\delta = (\gamma_1 - \gamma_2)(\gamma_2 - \gamma_3)(\gamma_3 - \gamma_1) \in L$로 두면 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (2)에 의해 $\delta^2 = \iota(-31)$이다. 따라서 $\sqrt{-31}$은 $\delta$이거나 $-\delta$이고 $L$에 속한다.

**2.** 근의 차의 제곱을 모두 곱하면 $\iota(-31)$이고 이것은 $Q$에 속하지 않으므로, 서로 다른 두 근의 차는 $Q$에 속하지 않는다. 따라서 [[decomposition-group-maps-onto-residue-galois-group|분해군에서 잔류체의 자기동형군으로 가는 준동형]]의 (6)에 의해 $p$는 $L$에서 분기하지 않고, 세 근의 류는 $k_Q = \mathcal{O}_L/Q$에서 서로 다르다.

근 $\alpha$에 대하여 $\operatorname{Frob}_Q(\alpha)$는 근이고 $\alpha^p$과 $Q$를 법으로 합동이다. 근의 류가 서로 다르므로 $\operatorname{Frob}_Q(\alpha) = \alpha$인 것은 $\alpha^p - \alpha \in Q$인 것과 같다. $k_Q$에서 $X^p - X$의 근은 소체의 $p$개의 원소가 전부이므로, 이것은 $\alpha - \iota(r) \in Q$인 정수 $r$이 있다는 것과 같다.

그런 $r$에서 $\iota(g(r)) \in Q$이므로 $p \mid g(r)$이다. 거꾸로 $p \mid g(r)$이면 $\prod_{j=1}^{3} (\iota(r) - \gamma_j) = \iota(g(r)) \in Q$이므로 $\iota(r) - \gamma_j \in Q$인 $j$가 있고, 근의 류가 서로 다르므로 그런 $j$는 하나뿐이다. 이렇게 $g^{\rho}$의 근 $[r]$과 $\operatorname{Frob}_Q$가 고정하는 근이 하나씩 짝지어진다.

**3.** 분기하지 않으므로 [[frobenius-element|프로베니우스 원소]]의 (2)에 의해 잔류 차수 $f$는 $\operatorname{Frob}_Q$의 위수이고 소 아이디얼은 $\frac{6}{f}$개이다.

- $p = 2$: $g(0) = 1$, $g(1) = 3$이므로 근이 없다. $\operatorname{Frob}_Q$는 세 근을 차례로 돌리므로 위수가 $3$이다. 소 아이디얼은 $2$개이고 $f = 3$이다.
- $p = 3$: $g(0) = 1$, $g(1) = 3$, $g(2) = 11$이므로 근은 하나이다. $\operatorname{Frob}_Q$는 나머지 두 근을 맞바꾸므로 위수가 $2$이다. 소 아이디얼은 $3$개이고 $f = 2$이다.
- $p = 47$: 근이 셋이므로 $\operatorname{Frob}_Q = i_L$이다. $47$은 $L$에서 완전히 갈라지고 소 아이디얼은 $6$개, $f = 1$이다.

**4.** $31$은 $M$에서 분기하므로 $L$에서도 분기한다. $\mathcal{O}_L/Q$에서 $g$를 줄인 다항식은 $(X - \gamma_1)(X - \gamma_2)(X - \gamma_3)$을 줄인 것이기도 하므로, 번호를 바꾸면 $\gamma_1$의 류는 $3$의 류이고 $\gamma_2$와 $\gamma_3$의 류는 $14$의 류이다. $31 \nmid 11$이므로 두 류는 다르다.

$\sigma \in \mathsf{D}_Q$라 하자. $\gamma_1 - \iota(3) \in Q$이므로 $\sigma(\gamma_1) - \iota(3) \in \sigma(Q) = Q$이고, 류가 $3$인 근은 $\gamma_1$뿐이므로 $\sigma(\gamma_1) = \gamma_1$이다. 1에 의해 그런 $\sigma$는 $i_L$과 $\gamma_2$, $\gamma_3$을 맞바꾸는 원소 둘뿐이므로 $|\mathsf{D}_Q| \le 2$이다. 분기하므로 $|\mathsf{I}_Q| \ge 2$이고 $\mathsf{I}_Q \subseteq \mathsf{D}_Q$이므로 $|\mathsf{D}_Q| = |\mathsf{I}_Q| = 2$이다. 따라서 $e = 2$, $f = 1$이고 소 아이디얼은 $g = 3$개이다.
:::

:::exercise[소수가 완전히 갈라지는 가장 큰 부분체]
$K$가 갈루아 군 $G$가 아벨군인 갈루아 수체이고 $p$가 $K$에서 분기하지 않는 소수라 하자.
$$
M = \{x \in K : \operatorname{Frob}_p(x) = x\}
$$
로 둔다.

1. $M$은 $K$의 부분체이고, $K$의 부분체 $N$에 대하여 $p$가 $N$에서 완전히 갈라지는 것은 정확히 $N \subseteq M$일 때임을 보여라.
2. $M$의 차수는 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼의 개수와 같음을 보여라.
3. $K = \iota(\mathbb{Q})(\sqrt{-3}, \sqrt{13})$이고 $p = 2, 7, 17, 43$일 때 $M$을 구하여라.
:::

:::solution
$H = \langle \operatorname{Frob}_p \rangle$라 하면 $M$은 고정체 $K^H$이고 $K$의 부분체이다. [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 (1)에 의해 $\operatorname{Aut}(K/M) = H$이다.

**1.** $G$가 아벨군이므로 $\operatorname{Aut}(K/N)$은 $G$의 정규부분군이고, [[galois-number-field|갈루아 수체]]의 (4)에 의해 $N$은 갈루아 수체이다. [[frobenius-in-subfields|부분체의 소 아이디얼과 프로베니우스 원소의 제한]]의 (4)에 의해 $p$가 $N$에서 완전히 갈라지는 것은 $\operatorname{Frob}_p \in \operatorname{Aut}(K/N)$인 것, 곧 $\operatorname{Frob}_p$가 $N$의 모든 원소를 고정하는 것과 같다. 이것은 $N \subseteq M$이라는 말이다.

**2.** 기본정리의 (3)에 의해 $M$의 차수는 $[G : H]$이다. [[frobenius-element|프로베니우스 원소]]의 (2)에 의해 $H$는 $p$ 위의 소 아이디얼의 분해군이고, [[decomposition-group|분해군과 관성군]]의 (2)에 의해 그 지표는 $p$ 위의 소 아이디얼의 개수이다.

**3.** $K$에서 분기하는 소수는 $3$과 $13$뿐이므로(셋째 문제의 1) 네 소수는 $K$에서 분기하지 않는다. 부분체의 소 아이디얼과 프로베니우스 원소의 제한의 (5)로 $\operatorname{Frob}_p$를 구한다.

- $p = 2$: 두 이차 부분체에서 관성이므로 $\operatorname{Frob}_2$는 $\sqrt{-3}$과 $\sqrt{13}$의 부호를 모두 바꾼다. 위수가 $2$이므로 $M$의 차수는 $2$이고, $\sqrt{-3}\sqrt{13}$은 고정되며 그 제곱은 $\iota(-39)$이다. 따라서 $M = \iota(\mathbb{Q})(\sqrt{-39})$이다.
- $p = 7$: $2^2 \equiv -3 \pmod 7$이므로 $\left(\frac{-3}{7}\right) = 1$이다. 법 $7$의 $0$이 아닌 제곱은 $1, 2, 4$이고 $13 \equiv 6$이므로 $\left(\frac{13}{7}\right) = -1$이다. $M = \iota(\mathbb{Q})(\sqrt{-3})$이다.
- $p = 17$: 법 $17$의 $0$이 아닌 제곱은 $1, 2, 4, 8, 9, 13, 15, 16$이다. $-3 \equiv 14$는 여기에 없고 $13$은 있으므로 $M = \iota(\mathbb{Q})(\sqrt{13})$이다.
- $p = 43$: $13^2 = 169 \equiv -3 \pmod{43}$이고 $20^2 = 400 \equiv 13 \pmod{43}$이므로 두 기호가 모두 $1$이다. $\operatorname{Frob}_{43} = i_K$이고 $M = K$이다. 곧 $43$은 $K$에서 완전히 갈라진다.
:::

:::exercise[갈루아 부분체 위의 차수 2인 확대]
$M = \iota(\mathbb{Q})(\sqrt{6})$이고 복소수 $\gamma$가 $\gamma^2 = 1 + \sqrt{6}$을 만족하며 $K = \iota(\mathbb{Q})(\gamma)$라 하자. $K$는 차수가 $4$인 수체이고 $\gamma$의 최소다항식은 $g = X^4 - 2X^2 - 5$를 옮긴 것이다.

1. $|\operatorname{Aut}(K/M)| = 2 = [K : M]$임을 보여라.
2. $K$는 갈루아 수체가 아님을 보여라. "$M$이 갈루아 수체이고 $|\operatorname{Aut}(K/M)| = [K : M]$이면 $K$는 갈루아 수체이다"는 참인가?
3. $\operatorname{disc}_K(1, \gamma, \gamma^2, \gamma^3) = -46080$임을 보여라.
4. $19$ 위의 $\mathcal{O}_K$의 소 아이디얼의 잔류 차수를 모두 구하고, 이것으로 2를 다시 확인하여라.
:::

:::solution
정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

**1.** $\sqrt{6} = \gamma^2 - 1 \in K$이므로 $M \subseteq K$이고 $[K : M] = 4/2 = 2$이다. $-\gamma$도 $g^{\iota}$의 근이고 $K$에 속하므로 $\tau(\gamma) = -\gamma$인 $\tau \in \operatorname{Aut}(K)$가 있고, $\tau(\sqrt{6}) = \gamma^2 - 1 = \sqrt{6}$이므로 $\tau \in \operatorname{Aut}(K/M)$이다. 거꾸로 $\sigma \in \operatorname{Aut}(K/M)$이면 $\sigma(\gamma)^2 = 1 + \sqrt{6} = \gamma^2$이므로 $\sigma(\gamma)$는 $\gamma$이거나 $-\gamma$이다. 따라서 $\operatorname{Aut}(K/M) = \{i_K, \tau\}$이다.

**2.** $1 + \sqrt{6}$은 양수를 옮긴 수이므로 $K \subseteq \iota(\mathbb{R})$이다. 한편 $\delta^2 = 1 - \sqrt{6}$인 복소수 $\delta$도 $g^{\iota}$의 근인데, $\delta^2$이 음수를 옮긴 수이므로 $\delta \notin K$이다. [[galois-number-field|갈루아 수체]]의 (2)의 (라)가 성립하지 않으므로 $K$는 갈루아 수체가 아니다. $M$은 이차 수체이므로 갈루아 수체이고 1이 성립하므로, 그 문장은 거짓이다.

**3.** $g' = 4X^3 - 4X$이므로 $g'(\gamma) = 4\gamma(\gamma^2 - 1) = 4\gamma\sqrt{6}$이다. $\operatorname{Nm}_K(\gamma) = g(0) = -5$이고 $\operatorname{Nm}_K(\sqrt{6}) = \operatorname{Nm}_M(\sqrt{6})^2 = 36$이므로
$$
\begin{aligned}
\operatorname{Nm}_K(g'(\gamma)) &= 4^4 \cdot (-5) \cdot 36 \\
&= -46080
\end{aligned}
$$
이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (3)에서 $n = 4$의 부호는 $(-1)^6 = 1$이다.

**4.** $46080 = 2^{10} \cdot 3^2 \cdot 5$는 $19$의 배수가 아니므로 $\gamma$와 $p = 19$에 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]를 쓸 수 있다. $-24 \equiv -5 \pmod{19}$이고 $5^2 = 25 \equiv 6 \pmod{19}$이므로 $\mathbb{Z}_{19}[X]$에서
$$
\begin{aligned}
g^{\rho} &= (X^2 - 6)(X^2 + 4) \\
&= (X - 5)(X + 5)(X^2 + 4)
\end{aligned}
$$
이다. 법 $19$의 $0$이 아닌 제곱은 $1, 4, 5, 6, 7, 9, 11, 16, 17$이고 $-4 \equiv 15$는 여기에 없으므로 $X^2 + 4$는 기약이다. 따라서 $19$ 위의 소 아이디얼은 셋이고 잔류 차수는 $1$, $1$, $2$이다. $K$가 갈루아 수체라면 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 (4)에 의해 잔류 차수가 모두 같아야 하므로, $K$는 갈루아 수체가 아니다.
:::
