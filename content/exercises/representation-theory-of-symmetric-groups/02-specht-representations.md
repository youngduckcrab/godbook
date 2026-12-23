---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.3.5. Young modules, Exercise 5.3.3 (p.286) — 문제 '둘째 행에 칸이 하나인 모양의 불변 부분공간'의 1과 닿아 있는 대상(Young module 의 1차원 부분표현은 상수 벡터가 생성하는 것 하나뿐이다)"
added: 2026-12-23
---

:::exercise[모양 (3, 1, 1) 의 폴리타블로이드]
$1 \le a < b < c \le 5$일 때, 첫째 열에 위에서부터 $a, b, c$가 있고 첫째 행의 나머지 두 칸에 남은 두 글자가 작은 것부터 있는 $(3, 1, 1)$-타블로를 $t_{abc}$라 하자.

1. $\mathbf{e}_{t_{123}}$을 $M^{(3, 1, 1)}$의 기저로 전개하라. 단어는 글자를 이어 적는다.
2. $\mathbf{e}_u$가 $\mathbf{e}_{t_{123}}$이거나 $-\mathbf{e}_{t_{123}}$인 $(3, 1, 1)$-타블로 $u$는 몇 개인가?
3. $\mathbf{e}_{t_{234}} - \mathbf{e}_{t_{134}} + \mathbf{e}_{t_{124}} - \mathbf{e}_{t_{123}} = 0$임을 보여라.
:::

:::solution
**1.** $\operatorname{row}_{t_{123}} = 12311$이고 열 안정자는 $4$와 $5$를 고정하는 치환 여섯 개이다. [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 (1)에 의해, 처음 세 자리에 놓인 $1, 2, 3$의 차례마다 그 치환의 부호를 붙여 더하면
$$
\begin{aligned}
\mathbf{e}_{t_{123}} = {}& e_{12311} - e_{13211} - e_{21311} \\
&+ e_{23111} + e_{31211} - e_{32111}
\end{aligned}
$$
이다.

**2.** $\mathbf{e}_u$에서 계수가 $0$이 아닌 단어는 $u$의 첫째 열의 글자를 그 안에서 옮긴 것이다. 한 자리 $x$에 대하여, 그런 단어 가운데 $x$번째 글자가 $1$이 아닌 것이 있는 것은 정확히 $x$가 $u$의 첫째 열에 있을 때이다. 곧 $\mathbf{e}_u$가 첫째 열의 글자의 집합을 정하고, 부호를 바꾸어도 이 집합은 같다. 그러므로 $\mathbf{e}_u = \pm \mathbf{e}_{t_{123}}$이면 $u$의 첫째 열의 글자는 $1, 2, 3$이다.

거꾸로 $u$의 첫째 열의 글자가 $1, 2, 3$이라 하자. $u = \pi \circ \tau \circ t_{123}$이고 $\pi$는 $1, 2, 3$만, $\tau$는 $4, 5$만 옮긴다. $\tau \circ t_{123}$은 $t_{123}$과 $\operatorname{row}$도 열 안정자도 같으므로 폴리타블로이드가 같고, 여기에 $\pi$를 합성하면 폴리타블로이드와 슈페히트 표현의 (3)에 의해 부호만 붙는다. 그런 $u$는 $3! \cdot 2! = 12$개이다.

**3.** 서로 다른 $x, y$에 대하여 $x$번째 글자가 $2$, $y$번째 글자가 $3$이고 나머지가 $1$인 단어를 $w(x, y)$라 하고
$$
[x, y] = e_{w(x, y)} - e_{w(y, x)}
$$
로 두자. 1번과 같은 계산으로 $a < b < c$이면
$$
\mathbf{e}_{t_{abc}} = [b, c] - [a, c] + [a, b]
$$
이다. 이것을 네 항에 넣으면
$$
\begin{aligned}
&\bigl([3, 4] - [2, 4] + [2, 3]\bigr) \\
&\quad - \bigl([3, 4] - [1, 4] + [1, 3]\bigr) \\
&\quad + \bigl([2, 4] - [1, 4] + [1, 2]\bigr) \\
&\quad - \bigl([2, 3] - [1, 3] + [1, 2]\bigr)
\end{aligned}
$$
이고, 여섯 개의 $[x, y]$가 부호가 반대인 것과 한 번씩 지워져 $0$이다.
:::

:::exercise[둘째 행에 칸이 하나인 모양의 불변 부분공간]
$n \ge 2$인 정수라 하고, $M^{(n-1, 1)}$의 모든 기저 벡터의 합을 $u$라 하자.

1. $M^{(n-1, 1)}$의 $S_n$-불변 부분공간은 $\{0\}$, $\operatorname{span}_{\mathbb{C}}(u)$, $S^{(n-1, 1)}$, $M^{(n-1, 1)}$의 넷뿐이고 이 넷은 서로 다름을 보여라.
2. $S^{(n-1, 1)}$에 속하지 않고 상수 함수도 아닌 $v \in M^{(n-1, 1)}$ 하나가 생성하는 부분표현은 무엇인가?
:::

:::solution
**1.** [[specht-representation-examples|슈페히트 표현의 예]]의 (3)에 의해 $S^{(n-1, 1)}$은 값의 합이 $0$인 함수 전체이고 차원은 $n - 1$이다. [[specht-subrepresentation-theorem|슈페히트 표현과 불변 부분공간의 두 갈래]]의 (3)에 의해 $(S^{(n-1, 1)})^\perp$는 $1$차원이다. 값의 합이 $0$인 $v$에서 $\langle v, u \rangle = 0$이므로 $(S^{(n-1, 1)})^\perp = \operatorname{span}_{\mathbb{C}}(u)$이다.

$U$가 불변 부분공간이라 하자. 같은 항목의 (4)에 의해 $S^{(n-1, 1)} \subseteq U$이거나 $U \subseteq \operatorname{span}_{\mathbb{C}}(u)$이다. 앞의 경우 $U$의 차원은 $n - 1$이나 $n$이므로 $U$는 $S^{(n-1, 1)}$이거나 $M^{(n-1, 1)}$이다. 뒤의 경우 $U$는 $\{0\}$이거나 $\operatorname{span}_{\mathbb{C}}(u)$이다. 거꾸로 넷은 모두 불변 부분공간이다. 차원은 차례로 $0$, $1$, $n - 1$, $n$이고, $n = 2$일 때 차원이 같은 가운데 둘은 $u \notin S^{(1, 1)}$이므로 다르다.

**2.** $v$가 생성하는 부분표현은 $v$를 포함하는 불변 부분공간이다. $v$는 상수 함수가 아니므로 $\operatorname{span}_{\mathbb{C}}(u)$에 없고 $0$도 아니며, 가정에 의해 $S^{(n-1, 1)}$에도 없다. 1번에서 남는 것은 $M^{(n-1, 1)}$ 전체이다. 예를 들어 $v = e_f$ 하나가 전체를 생성한다.
:::

:::exercise[크기가 같은 두 영 부분군]
1. $\alpha$, $\beta$가 $n$의 합성열이고 $M^\alpha \cong M^\beta$이면 $\alpha^+ = \beta^+$임을 보여라.
2. $n = 8$에서 $M^{(6, 1, 1)}$과 $M^{(5, 3)}$은 차원이 같지만 동형이 아님을 보여라. $S_{(6, 1, 1)}$과 $S_{(5, 3)}$은 $S_8$에서 켤레인가?
:::

:::solution
**1.** $\lambda = \alpha^+$, $\mu = \beta^+$로 두자. [[young-permutation-representation|영 부분군과 순열 표현 M^α]]의 (6)에 의해 $M^\lambda \cong M^\alpha \cong M^\beta \cong M^\mu$이다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (3)에 의해 $M^\lambda$에서 $S^\lambda$의 기약 성분의 개수는 $1$이다. 동형인 표현에서는 이 수가 같으므로([[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (3)) $M^\mu$에서도 $1$이고, 다시 대칭군의 기약 표현의 분류의 (3)에 의해 $\lambda \trianglerighteq \mu$이다. $\lambda$와 $\mu$를 바꾸면 $\mu \trianglerighteq \lambda$이다. [[dominance-order|지배 순서]]의 (1)에 의해 $\lambda = \mu$이다.

**2.** 영 부분군의 원소의 개수는 $6!\,1!\,1! = 720$과 $5!\,3! = 720$으로 같다. 영 부분군과 순열 표현 M^α의 (2)에 의해 두 표현의 차원은 모두 $8!/720 = 56$이다. $(6, 1, 1) \ne (5, 3)$이므로 1번에 의해 동형이 아니다.

켤레가 아니다. $S_{(5, 3)} = \tau S_{(6, 1, 1)} \tau^{-1}$이면 $S_8$의 모든 표현 $(V, \rho)$에서 $v$를 $\rho(\tau)v$로 보내는 사상이 $V^{S_{(6, 1, 1)}}$을 $V^{S_{(5, 3)}}$ 위로 보내므로 두 공간의 차원이 같다. 그러면 영 부분군과 순열 표현 M^α의 (5)에 의해 두 순열 표현에서 모든 기약 표현의 기약 성분의 개수가 같고, 대칭군의 기약 표현의 분류의 (6)에 의해 지표가 같다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $M^{(6, 1, 1)} \cong M^{(5, 3)}$이 되어 어긋난다.
:::

:::exercise[열 안정자 위에서 부호를 붙여 더한 지표]
$n$이 자연수, $\lambda$, $\mu$가 $n$의 분할, $t$가 $\lambda$-타블로라 하자.

1. $\sum_{\pi \in C_t} \operatorname{sgn}(\pi)\, \chi^\lambda(\pi) = |C_t|$임을 보여라.
2. $\lambda \trianglerighteq \mu$가 아니면 $\sum_{\pi \in C_t} \operatorname{sgn}(\pi)\, \chi^\mu(\pi) = 0$임을 보여라.
3. 모든 $\mu$에서 2번의 합은 $|C_t|$의 $0$ 이상인 정수배임을 보여라. $n = 4$, $\lambda = (2, 2)$일 때, S₄ 의 지표표를 써서 $4$의 모든 분할 $\mu$에서 이 합을 계산하라.
:::

:::solution
$S_n$의 표현 $(V, \rho)$ 위의 $\varkappa_t = \sum_{\pi \in C_t} \operatorname{sgn}(\pi) \rho(\pi)$의 대각합은 $\sum_{\pi \in C_t} \operatorname{sgn}(\pi)\, \chi_V(\pi)$이다([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (i)).

**1.** $V = S^\lambda$로 두고 $P = |C_t|^{-1} \varkappa_t$라 하자. [[column-sign-operator|타블로의 행 안정자와 열 안정자, 열 부호 합]]의 (3)에 의해 $\varkappa_t \circ \varkappa_t = |C_t|\, \varkappa_t$이므로 $P \circ P = P$이다. [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 (4)에 의해 $P$의 상은 $\operatorname{span}_{\mathbb{C}}(\mathbf{e}_t)$이고 $\mathbf{e}_t \ne 0$이므로 $1$차원이다. 체 위의 선형사상의 대각합의 (6)의 (ii)에 의해 $\operatorname{tr} P = 1$, 곧 $\operatorname{tr} \varkappa_t = |C_t|$이다.

**2.** $V = S^\mu$로 두자. $S^\mu$ 위의 $\varkappa_t$는 $M^\mu$ 위의 것을 제한한 것이다. $\lambda \trianglerighteq \mu$가 아니므로 [[basic-lemma-for-tableaux|타블로와 단어의 기본 보조정리]]의 (4)에 의해 $M^\mu$ 위에서 $\varkappa_t$는 영사상이고, 대각합은 $0$이다.

**3.** 1번과 같이 $P = |C_t|^{-1} \varkappa_t$는 $S^\mu$ 위에서도 $P \circ P = P$를 만족한다. 따라서 $\operatorname{tr} P$는 $P$의 상의 차원이고, 합은 이 차원의 $|C_t|$배이다.

$\lambda = (2, 2)$이면 $C_t$는 원소가 넷이고, 항등원 하나, 호환 둘, 순환형의 분할이 $(2, 2)$인 것 하나이다. 부호는 차례로 $1$, $-1$, $1$이다. [[specht-representation-examples|슈페히트 표현의 예]]의 (5)와 [[character-table-of-s4|S₄ 의 지표표]]의 (3)에서 값을 읽으면
$$
\begin{array}{l|l}
\mu & \text{합} \\ \hline
(4) & 1 - 2 \cdot 1 + 1 = 0 \\
(3, 1) & 3 - 2 \cdot 1 + (-1) = 0 \\
(2, 2) & 2 - 2 \cdot 0 + 2 = 4 \\
(2, 1, 1) & 3 - 2 \cdot (-1) + (-1) = 4 \\
(1^4) & 1 - 2 \cdot (-1) + 1 = 4
\end{array}
$$
이다. 모두 $4$의 배수이고, $\mu = \lambda$에서 $|C_t| = 4$이며, $(2, 2)$가 지배하지 않는 $(4)$와 $(3, 1)$에서 $0$이다.
:::

:::exercise[순서쌍 위의 순열 표현에 두 번 들어 있는 성분]
$n \ge 3$인 정수라 하고 $E = \{z \in \mathbb{C}^n : z_1 + \cdots + z_n = 0\}$이라 하자. 서로 다른 $p, q \in \{1, \dots, n\}$에 대하여 $p$번째 글자가 $2$, $q$번째 글자가 $3$이고 나머지가 $1$인 단어를 $w(p, q)$로 쓴다. 이 단어들이 $X_{(n-2, 1, 1)}$의 원소 전부이다.

1. $M^{(n-2, 1, 1)}$에서 $S^{(n-1, 1)}$의 기약 성분의 개수가 $2$임을 보여라.
2. $b \in \mathbb{C}$에 대하여 $z \in E$를 $w(p, q)$에서의 값이 $z_p + b z_q$인 함수로 보내는 사상 $\varphi_b : E \to M^{(n-2, 1, 1)}$은 단사인 얽힘 사상임을 보여라.
3. $M^{(n-2, 1, 1)}$에는 $S^{(n-1, 1)}$과 동형인 불변 부분공간이 무한히 많음을 보여라.
:::

:::solution
**1.** [[specht-representation-examples|슈페히트 표현의 예]]의 (3)에 의해 $E$ 위의 부분표현은 $S^{(n-1, 1)}$과 동형이다. $S_{(n-2, 1, 1)}$은 $n - 1$과 $n$을 고정하는 치환 전체이므로, 이 부분군이 고정하는 $z \in E$는 $(a, \dots, a, c, d)$ 꼴이고 $(n - 2)a + c + d = 0$인 것이다. $a$와 $c$를 마음대로 정하면 $d$가 정해지므로 차원은 $2$이다. [[young-permutation-representation|영 부분군과 순열 표현 M^α]]의 (5)에 의해 구하는 개수는 $2$이다.

**2.** $\varphi_b$는 선형이다. $\sigma \cdot w(p, q) = w(\sigma(p), \sigma(q))$이므로, $\varphi_b(z)$를 $\sigma$로 옮긴 함수의 $w(p, q)$에서의 값은 $z_{\sigma^{-1}(p)} + b z_{\sigma^{-1}(q)}$이다. 이것은 $z$를 $\sigma$로 옮긴 벡터의 $\varphi_b$에 의한 상의 값과 같다. 곧 $\varphi_b$는 얽힘 사상이다.

$\varphi_b(z) = 0$이라 하자. $p \ne q$이면 $z_p = -b z_q$이다. $p$, $p'$이 서로 다르면 $n \ge 3$이므로 둘과 다른 $q$가 있고 $z_p = -b z_q = z_{p'}$이다. 따라서 $z$의 성분은 모두 같고, 합이 $0$이므로 $z = 0$이다.

**3.** [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)의 (i)에 의해 $U_b = \varphi_b(E)$는 $S^{(n-1, 1)}$과 동형인 불변 부분공간이다. $b \ne b'$이면 $U_b \ne U_{b'}$임을 보인다. $\varphi_b(z) = \varphi_{b'}(z')$이라 하자. 그러면 $p \ne q$일 때
$$
z_p - z'_p = b' z'_q - b z_q
$$
이다. $p$, $p'$이 서로 다르면 둘과 다른 $q$를 잡아 $z_p - z'_p = z_{p'} - z'_{p'}$을 얻는다. 따라서 $z - z'$의 성분은 모두 같고 합이 $0$이므로 $z = z'$이다. 이제 왼쪽이 $0$이므로 모든 $q$에서 $(b' - b) z_q = 0$이고 $z = 0$이다. 곧 $U_b \cap U_{b'} = \{0\}$이고, $U_b \ne \{0\}$이므로 둘은 다르다. $b$는 무한히 많으므로 이런 부분공간도 무한히 많다.
:::

:::exercise[슈페히트 표현에서 항등사상이 되는 치환]
$n$의 분할 $\lambda$에 대하여 $S^\lambda$의 준동형을 $\rho$라 하고, $\rho(\sigma)$가 항등사상인 $\sigma \in S_n$ 전체의 집합을 $K_\lambda$라 하자.

1. $n \ge 5$이고 $\lambda$가 $(n)$도 $(1^n)$도 아니면 $K_\lambda = \{e\}$임을 보여라.
2. $n = 4$, $\lambda = (2, 2)$이면 $K_\lambda$는 원소가 넷임을 보이고 모두 적어라. 1번의 어느 단계가 $n = 4$에서 깨지는가?
:::

:::solution
$K_\lambda$는 준동형의 핵이므로 $S_n$의 정규부분군이다.

**1.** [[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (1)에 의해 $K_\lambda$는 $\{e\}$, $A_n$, $S_n$ 가운데 하나이다. $K_\lambda \supseteq A_n$이라 하고 어긋남을 보인다. $\tau = (1\ 2)$라 하면 $S_n$의 모든 원소는 $A_n$의 원소이거나 $A_n$의 원소와 $\tau$의 곱이므로, 모든 $\rho(\sigma)$는 항등사상이거나 $\rho(\tau)$이다. $\rho(\tau) \circ \rho(\tau)$는 항등사상이므로, $v \in S^\lambda$에서 $v + \rho(\tau)v$와 $v - \rho(\tau)v$는 $\rho(\tau)$의 고유벡터이거나 $0$이다. $v \ne 0$이면 둘 가운데 적어도 하나는 $0$이 아니고, 그것이 생성하는 $1$차원 부분공간은 불변이다. $S^\lambda$는 기약이므로([[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1)) $S^\lambda$는 $1$차원이고 $\rho(\tau)$는 항등사상이거나 그 $-1$배이다. 앞의 경우 $\chi^\lambda$는 모든 값이 $1$이고, 뒤의 경우 $\chi^\lambda = \operatorname{sgn}$이다. [[specht-representation-examples|슈페히트 표현의 예]]의 (1), (2)와 대칭군의 기약 표현의 분류의 (4)에 의해 $\lambda = (n)$이거나 $\lambda = (1^n)$이 되어 가정과 어긋난다.

**2.** 슈페히트 표현의 예의 (5)에 의해 $\chi^{(2, 2)} = \xi$이다. $\sigma \in K_{(2, 2)}$이면 $\xi(\sigma) = \dim_{\mathbb{C}} S^{(2, 2)} = 2$이고, [[character-table-of-s4|S₄ 의 지표표]]의 (3)에 의해 $\sigma$는 항등원이거나 순환형의 분할이 $(2, 2)$이다.

거꾸로 그 셋이 모두 $K_{(2, 2)}$에 속함을 보인다. $K_{(2, 2)}$는 정규부분군이고 셋은 서로 켤레이므로 $\pi = (1\ 2)(3\ 4)$ 하나만 보면 된다. $S^{(2, 2)}$ 위의 $\rho(\pi)$는 $\rho(\pi) \circ \rho(\pi)$가 항등사상이므로 $\frac{1}{2}(i + \rho(\pi))$가 멱등이고($i$는 항등사상), 그 대각합은 $\frac{1}{2}(2 + 2) = 2$이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (6)의 (ii)에 의해 그 상은 $2$차원, 곧 $S^{(2, 2)}$ 전체이다. 상의 벡터에서 $\frac{1}{2}(i + \rho(\pi))$는 항등사상과 같으므로 $\rho(\pi)$는 항등사상이다. 따라서
$$
\begin{aligned}
K_{(2, 2)} = \{&e,\ (1\ 2)(3\ 4), \\
&(1\ 3)(2\ 4),\ (1\ 4)(2\ 3)\}
\end{aligned}
$$
이다.

$n = 4$에서는 정규부분군이 $\{e\}$, $A_4$, $S_4$뿐이라는 첫 단계가 깨진다. 대칭군의 정규부분군의 (3)이 말하는, 이 셋과 다른 정규부분군이 바로 $K_{(2, 2)}$이다.
:::
