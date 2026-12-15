---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3 Examples, 예 2 The symmetric group S3 (p.35) — 문제 'Q₈ 의 2차원 표현이 기약인 까닭을 벡터로'와 같은 발상(한 원소의 고유벡터를 다른 원소가 다른 곳으로 보내므로 불변인 부분공간이 영공간과 전체뿐이다). 출처는 S₃ 의 2차원 표현에 쓰고, 이 문제는 Q₈ 의 2차원 표현에 쓴다"
added: 2026-12-15
---

:::exercise[S₄ 가 두 원소 부분집합에 작용할 때]
$X = \{1, 2, 3, 4\}$이고 $Y$는 $X$의 원소가 둘인 부분집합 여섯 개
$$
\begin{gathered}
\{1, 2\},\ \{1, 3\},\ \{1, 4\}, \\
\{2, 3\},\ \{2, 4\},\ \{3, 4\}
\end{gathered}
$$
의 집합이다. $\sigma \in S_4$와 $B \in Y$에 $\sigma \cdot B = \sigma(B)$를 대응시키자.

1. 이것이 $S_4$의 $Y$ 위의 작용임을 보여라.
2. $\sigma = i, (1\ 2), (1\ 2)(3\ 4), (1\ 2\ 3), (1\ 2\ 3\ 4)$마다 $|Y^\sigma|$를 구하라.
3. 순열 표현 $(\mathbb{C}^Y, \rho_Y)$의 지표를 $S_4$의 기약 지표의 일차결합으로 나타내라.
:::

:::solution
1. $B = \{x, y\} \in Y$이면 $x \ne y$이고 $\sigma$가 단사이므로 $\sigma(B) = \{\sigma(x), \sigma(y)\}$는 $X$의 원소가 둘인 부분집합이다. $X$의 원소가 둘인 부분집합 $\{x, y\}$($x < y$)는 $x$, $y$를 $1, 2, 3, 4$에서 고르는 여섯 경우뿐이므로 $\sigma(B) \in Y$이다. $i(B) = B$이고 $(\sigma\tau)(B) = \sigma(\tau(B))$([[image-and-preimage|상]]과 합성)이므로 [[group-action|군의 작용]]의 작용의 조건 (i), (ii)가 성립한다.

2. $\sigma(B) = B$인 $B$를 센다. $B = \{x, y\}$이고 $\sigma(B) = B$이면 $\sigma(x) \in B$이다.

   - $\sigma = i$이면 여섯 원소가 모두 고정된다: $|Y^i| = 6$.
   - $\sigma = (1\ 2)$이면 $\{1, 2\}$와 $\{3, 4\}$는 고정되고, $1$이나 $2$ 가운데 하나만 가진 $B$는 다른 하나를 가진 집합으로 옮겨진다(예: $\{1, 3\} \to \{2, 3\}$). 곧 $|Y^{(1\ 2)}| = 2$이다.
   - $\sigma = (1\ 2)(3\ 4)$이면 $\{1, 2\}$, $\{3, 4\}$는 고정되고 $\{1, 3\} \leftrightarrow \{2, 4\}$, $\{1, 4\} \leftrightarrow \{2, 3\}$이므로 $|Y^\sigma| = 2$이다.
   - $\sigma = (1\ 2\ 3)$이면 $4 \in B$인 $B = \{x, 4\}$($x \le 3$)는 $\{\sigma(x), 4\}$로 가고 $\sigma(x) \ne x$이다. $4 \notin B$인 $B$는 $\{1, 2, 3\}$의 두 원소인데, $\{1, 2\} \to \{2, 3\} \to \{1, 3\} \to \{1, 2\}$이다. 곧 $|Y^\sigma| = 0$이다.
   - $\sigma = (1\ 2\ 3\ 4)$이면 $\{1, 2\} \to \{2, 3\} \to \{3, 4\} \to \{1, 4\} \to \{1, 2\}$이고 $\{1, 3\} \leftrightarrow \{2, 4\}$이므로 $|Y^\sigma| = 0$이다.

3. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi_{\rho_Y}(\sigma) = \iota(|Y^\sigma|)$이고, [[class-function|류함수와 그 내적]]의 (1)에 의해 $\chi_{\rho_Y}$는 류함수이다. [[character-table-of-s4|S₄ 의 지표표]]의 (1)에 의해 2의 다섯 원소는 차례로 켤레류 $\{i\}$, $T$, $D$, $C$, $F$에 들고, 이 다섯이 켤레류 전체이다. 따라서 $\chi_{\rho_Y}$의 값은 이 켤레류에서 차례로 $6, 2, 2, 0, 0$이다. 류함수와 그 내적의 (5)와 S₄ 의 지표표의 (3)의 표(켤레류의 원소의 개수 $1, 6, 3, 8, 6$)로
   $$
   \begin{aligned}
   \langle \chi_{\rho_Y}, u_{S_4} \rangle &= \tfrac{1}{24}(6 + 12 + 6) \\ &= 1, \\
   \langle \chi_{\rho_Y}, \operatorname{sgn} \rangle &= \tfrac{1}{24}(6 - 12 + 6) \\ &= 0, \\
   \langle \chi_{\rho_Y}, \chi \rangle &= \tfrac{1}{24}(18 + 12 - 6) \\ &= 1, \\
   \langle \chi_{\rho_Y}, \operatorname{sgn}\chi \rangle &= \tfrac{1}{24}(18 - 12 - 6) \\ &= 0, \\
   \langle \chi_{\rho_Y}, \xi \rangle &= \tfrac{1}{24}(12 + 0 + 12) \\ &= 1
   \end{aligned}
   $$
   이다(아래첨자 $S_4$를 줄여 적었다. 표의 값은 모두 실수이므로 켤레는 그대로이다). [[irreducible-characters|기약 지표 전체]]의 (5)에 의해
   $$
   \chi_{\rho_Y} = u_{S_4} + \chi + \xi
   $$
   이다. $i$에서의 값 $1 + 3 + 2 = 6$이 $|Y|$와 맞는다.
:::

:::exercise[A₄ 의 3차원 기약 지표의 제곱]
[[character-table-of-a4|A₄ 의 지표표]]의 $\chi$에 대하여 $\chi^2 = \chi\chi$를 점마다 곱([[linear-characters|1차원 지표]]의 정의)으로 정하자.

1. $\chi^2$을 $A_4$의 기약 지표의 일차결합으로 나타내라.
2. $\chi^2$이 $A_4$의 어떤 표현의 지표임을 보여라.
:::

:::solution
1. A₄ 의 지표표의 (2)의 표에서 $\chi$의 값은 켤레류 $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$에서 차례로 $3, -1, 0, 0$이므로 $\chi^2$의 값은 $9, 1, 0, 0$이다. $\chi^2$은 류함수이다(같은 켤레류의 두 원소에서 $\chi$의 값이 같으므로 $\chi^2$의 값도 같고, [[class-function|류함수와 그 내적]]의 (1)). 켤레류의 원소의 개수는 $1, 3, 4, 4$이고(A₄ 의 지표표의 (1)), 류함수와 그 내적의 (5)로 $\chi^2$이 $0$인 두 켤레류는 빠지므로
   $$
   \begin{aligned}
   \langle \chi^2, \lambda_k \rangle &= \tfrac{1}{12}(9 \cdot 1 + 3 \cdot 1 \cdot 1) \\
   &= 1 \quad (k = 0, 1, 2), \\
   \langle \chi^2, \chi \rangle &= \tfrac{1}{12}(9 \cdot 3 + 3 \cdot 1 \cdot (-1)) \\
   &= 2
   \end{aligned}
   $$
   이다(표에서 $\lambda_k$는 $i$와 $D$에서 $1$이다). [[characters-span-class-functions|지표가 류함수를 생성한다]]의 (2)에 의해
   $$
   \chi^2 = \lambda_0 + \lambda_1 + \lambda_2 + 2\chi
   $$
   이다. $i$에서 $1 + 1 + 1 + 6 = 9$가 맞는다.

2. [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi_{U_k} = \lambda_k$인 기약 표현 $(U_k, \sigma_k)$($k = 0, 1, 2$)와 $\chi_W = \chi$인 기약 표현 $(W, \tau)$가 있다. [[direct-sum-of-representations|표현의 직합]]의 (1)에 의해 다섯 표현 $U_0, U_1, U_2, W, W$의 직합은 $A_4$의 표현이고, [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)에 의해 그 지표는 $\lambda_0 + \lambda_1 + \lambda_2 + \chi + \chi = \chi^2$이다.
:::

:::exercise[S₄ 의 기약 지표를 A₄ 로 제한하기]
$(V, \rho)$가 $S_4$의 표현이면 [[representation-examples|표현의 예]]의 (5)의 (i)에 의해 $(V, \rho|_{A_4})$는 $A_4$의 표현이다. $\operatorname{Irr}(S_4)$의 다섯 원소 $u_{S_4}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\xi$마다, 그 지표를 갖는 $S_4$의 표현을 $A_4$로 제한한 표현의 지표를 $\operatorname{Irr}(A_4)$의 원소의 일차결합으로 나타내라. 제한한 표현이 기약 표현인 것은 어느 것인가?
:::

:::solution
*제한한 표현의 지표.* $(V, \rho)$가 $S_4$의 표현이면 $\sigma \in A_4$에서 $\chi_{(V, \rho|_{A_4})}(\sigma) = \operatorname{tr} \rho(\sigma) = \chi_V(\sigma)$이므로([[character-of-a-representation|표현의 지표]]의 정의), 제한한 표현의 지표는 $\chi_V$를 $A_4$로 제한한 함수이다.

*켤레류의 대응.* [[alternating-group|교대군]]의 (5)에 의해 $A_4 = \{i\} \cup C \cup D$이고, [[character-table-of-a4|A₄ 의 지표표]]의 (1)에 의해 $C$는 $A_4$의 두 켤레류 $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$의 합집합이다. [[character-table-of-s4|S₄ 의 지표표]]의 (3)의 표에서 다섯 기약 지표의 $\{i\}$, $D$, $C$ 위의 값을 읽으면, 제한한 함수의 $A_4$의 켤레류 $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$ 위의 값은 차례로 다음과 같다.

- $u_{S_4}$, $\operatorname{sgn}$의 제한: $1, 1, 1, 1$
- $\chi$, $\operatorname{sgn}\chi$의 제한: $3, -1, 0, 0$
- $\xi$의 제한: $2, 2, -1, -1$

($\operatorname{sgn}$은 짝치환에서 $1$이므로 $A_4$ 위에서 $u$와 같고, 따라서 $\operatorname{sgn}\chi$의 제한은 $\chi$의 제한과 같다.)

*펴기.* A₄ 의 지표표의 (2)의 표와 비교하면 첫째 줄은 $\lambda_0 = u_{A_4}$, 둘째 줄은 $A_4$의 $\chi$와 값이 같다. 셋째 줄은 $\lambda_1 + \lambda_2$와 같다: $\{i\}$, $D$에서 $1 + 1 = 2$이고, 두 $3$-순환치환의 켤레류에서 $\omega + \omega^2$인데 [[roots-of-unity|1 의 n제곱근]]의 (6)에 의해 $1 + \omega + \omega^2 = 0$이므로 $\omega + \omega^2 = -1$이다($\omega = \omega_3$). 정리하면

| $S_4$의 기약 지표 | $A_4$로 제한한 지표 |
|---|---|
| $u_{S_4}$, $\operatorname{sgn}$ | $\lambda_0$ |
| $\chi$, $\operatorname{sgn}\chi$ | $\chi$ ($A_4$의 것) |
| $\xi$ | $\lambda_1 + \lambda_2$ |

이다. 앞의 넷은 제한한 지표가 $\operatorname{Irr}(A_4)$의 원소이므로 [[irreducible-characters|기약 지표 전체]]의 (2)에 의해 제한한 표현이 기약 표현이다. $\xi$의 제한은 같은 항목의 (5)의 마지막 식으로 노름이 $1^2 + 1^2 = 2 \ne 1$이므로 [[irreducibility-criterion|기약 판정]]의 (3)에 의해 기약 표현이 아니다. 곧 기약 표현을 부분군으로 제한하면 기약이 아닐 수 있다.
:::

:::exercise[Q₈ 의 2차원 표현이 기약인 까닭을 벡터로]
[[character-table-of-quaternion-group|Q₈ 의 지표표]]의 (3)의 $2$차원 표현 $(\mathbb{C}^2, \rho)$를 생각하자. 곧 $\rho(a)$, $\rho(b)$는 행렬
$$
x = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}, \qquad
y = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
$$
을 곱하는 사상이다. 지표의 내적을 쓰지 않고, $\mathbb{C}^2$의 $Q_8$-불변 부분공간이 $\{0\}$과 $\mathbb{C}^2$뿐임을 직접 보여라.
:::

:::solution
[[representation-of-a-group|군의 표현]]의 (4)에 의해 $\rho(a)v = xv$, $\rho(b)v = yv$이다. $e_1 = (1, 0)$, $e_2 = (0, 1)$이면 $ye_1 = (0, -1) = -e_2$이고 $ye_2 = (1, 0) = e_1$이다.

[[irreducible-representation|기약 표현]]의 (3)에 의해, $v \ne 0$인 모든 $v \in \mathbb{C}^2$에서 $W_v = \mathbb{C}^2$임을 보이면 된다. $v = (v_1, v_2) \ne 0$이라 하자. [[subrepresentation|부분표현]]의 (8)의 (ii)에 의해 $W_v$는 $v$, $xv$, $yv$를 원소로 갖는 부분공간이다. $xv = (iv_1, -iv_2)$이므로
$$
\begin{aligned}
v - i\,xv &= (2v_1, 0), \\
v + i\,xv &= (0, 2v_2)
\end{aligned}
$$
도 $W_v$에 든다. 또 $W_v$는 $Q_8$-불변이므로 $w \in W_v$이면 $yw \in W_v$이다.

- $v_1 \ne 0$이면 $e_1 = (2v_1)^{-1}(2v_1, 0) \in W_v$이고 $-e_2 = ye_1 \in W_v$이므로 $e_2 \in W_v$이다.
- $v_1 = 0$이면 $v_2 \ne 0$이므로 $e_2 \in W_v$이고 $e_1 = ye_2 \in W_v$이다.

어느 경우든 $e_1, e_2 \in W_v$이고, 모든 $(c_1, c_2) \in \mathbb{C}^2$는 $c_1e_1 + c_2e_2$이므로 $W_v = \mathbb{C}^2$이다. 따라서 $(\mathbb{C}^2, \rho)$는 기약 표현이고, $Q_8$-불변 부분공간은 $\{0\}$과 $\mathbb{C}^2$뿐이다(기약 표현의 정의). 이것은 Q₈ 의 지표표의 (3)이 $\eta \in \operatorname{Irr}(Q_8)$로 말하는 것과 같은 결론이다.
:::

:::exercise[한 기약 지표로는 S₄ 의 켤레류를 가를 수 없다]
[[characters-span-class-functions|지표가 류함수를 생성한다]]의 (6)에 의해, $\sigma, \tau \in S_4$가 켤레인 것은 정확히 모든 $\psi \in \operatorname{Irr}(S_4)$에서 $\psi(\sigma) = \psi(\tau)$일 때이다.

1. 각 $\psi \in \operatorname{Irr}(S_4)$마다 $\psi(\sigma) = \psi(\tau)$이지만 켤레가 아닌 $\sigma, \tau \in S_4$를 찾아라. 곧 기약 지표 하나만으로는 켤레를 판정할 수 없다.
2. 두 기약 지표 $\chi$, $\operatorname{sgn}\chi$만으로는 판정할 수 있음을 보여라. 곧 $\chi(\sigma) = \chi(\tau)$이고 $(\operatorname{sgn}\chi)(\sigma) = (\operatorname{sgn}\chi)(\tau)$이면 $\sigma$와 $\tau$는 켤레이다.
:::

:::solution
[[character-table-of-s4|S₄ 의 지표표]]의 (1)에 의해 $S_4$의 켤레류는 $\{i\}$, $T$, $D$, $C$, $F$이고 서로 다르다. 서로 다른 켤레류의 원소끼리는 켤레가 아니다([[conjugacy-class|켤레류]]의 (1)). 기약 지표는 류함수이므로 각 켤레류 위의 값으로 정해진다. 같은 항목의 (3)의 표를 쓴다.

1. 
   - $u_{S_4}$: $(1\ 2) \in T$와 $(1\ 2\ 3) \in C$에서 둘 다 $1$이다.
   - $\operatorname{sgn}$: $i$와 $(1\ 2)(3\ 4) \in D$에서 둘 다 $1$이다.
   - $\chi$: $(1\ 2)(3\ 4) \in D$와 $(1\ 2\ 3\ 4) \in F$에서 둘 다 $-1$이다.
   - $\operatorname{sgn}\chi$: $(1\ 2) \in T$와 $(1\ 2)(3\ 4) \in D$에서 둘 다 $-1$이다.
   - $\xi$: $(1\ 2) \in T$와 $(1\ 2\ 3\ 4) \in F$에서 둘 다 $0$이다.

   각 쌍은 서로 다른 켤레류에 들므로 켤레가 아니다.

2. 두 지표의 값의 쌍 $(\chi, \operatorname{sgn}\chi)$는 다섯 켤레류에서 차례로
   $$
   \begin{gathered}
   (3, 3),\ (1, -1),\ (-1, -1), \\
   (0, 0),\ (-1, 1)
   \end{gathered}
   $$
   이고 이 다섯 쌍은 서로 다르다. $\sigma \in K$, $\tau \in K'$($K$, $K'$은 켤레류)이고 두 값이 같으면 위 쌍이 같으므로 $K = K'$이고, 따라서 $\tau \in K = \operatorname{cl}(\sigma)$이다.
:::
