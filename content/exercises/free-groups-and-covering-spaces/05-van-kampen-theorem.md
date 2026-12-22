---
written_by: Claude
status: reviewed
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절 'Fundamental groups of knot and link complements', p. 14 — 문제 '3차원 구면을 두 조각으로 나누기'와 같은 분할(출처는 S³ 을 원환면에서 만나는 두 입체 원환면의 합집합으로 쓰고 매듭의 여집합의 기본군을 구한다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절 'Fundamental groups of knot and link complements', p. 14 — 문제 '아벨화가 같은 두 공간'의 첫째 군과 같은 꼴의 군(출처는 표시 ⟨a, b | aᵐ = bⁿ⟩ 을 매듭의 여집합의 기본군으로 얻고 m, n 이 이 군으로 정해짐을 중심과 아벨화로 설명한다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Example 7.20, p. 26 — 문제 '원판 셋 가운데 하나를 뺄 때'의 X₃ 과 같은 표시(출처는 ⟨a, b | a², b²⟩ 를 사영평면 둘의 쐐기의 기본군으로 놓고 그 피복을 그린다)"
added: 2026-12-22
---

:::exercise[교환자와 제곱을 맞붙인 공간]
[[van-kampen-theorem|판 카펜 정리]]의 가정과 기호를 쓰고, 다음을 가정한다. $P$는 서로 다른 두 원소 $a$, $b$로 이루어진 자유 기저를 갖고, $Q$는 $c$로 생성되는 무한 순환군이며, $C$는 한 원소 $d$로 생성되고
$$
\begin{aligned}
(i_U)_*(d) &= aba^{-1}b^{-1}, \\
(i_V)_*(d) &= c^2
\end{aligned}
$$
이다.

1. $\pi_1(X, x_0)$의 표시를 하나 구하여라.
2. $\pi_1(X, x_0)$의 아벨화를 구하고, $\pi_1(X, x_0)$에서 $\mathbb{Z}_2$로 가는 준동형의 개수를 구하여라.
3. $\pi_1(X, x_0)$은 아벨군인가?
:::

:::solution
"판 카펜의 ($n$)"은 판 카펜 정리의 번호이고, "아벨화의 ($n$)"은 [[abelianization-of-a-presentation|표시의 아벨화]]의 번호이다.

**1.** $P$는 자유 기저 $\{a, b\}$를 가지므로 표시 $\langle a, b \mid \ \rangle$을, $Q$는 [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (iii)에 의해 표시 $\langle c \mid \ \rangle$을 갖는다. 판 카펜의 (5)를 $C_0 = \{d\}$, $\mu(d) = aba^{-1}b^{-1}$, $\nu(d) = c^2$으로 쓰면 $\pi_1(X, x_0)$은 표시
$$
\langle a, b, c \mid aba^{-1}b^{-1} = c^2 \rangle
$$
을 갖는다.

**2.** 관계 $aba^{-1}b^{-1}c^{-2}$의 $a$, $b$, $c$에 대한 지수 합은 차례로 $0$, $0$, $-2$이다. 아벨화의 (2)에 의해 아벨화는 $\mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}$를 $(0, 0, -2)$가 생성하는 부분군으로 나눈 몫군이다. $(k, l, m)$을 $(k, l, [m])$으로 보내는 전사 준동형 $\mathbb{Z} \times \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}_2$의 핵이 바로 이 부분군이므로, [[first-isomorphism-theorem|제1 동형 정리]]에 의해 아벨화는
$$
\mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}_2
$$
와 동형이다.

$\mathbb{Z}_2$로 가는 준동형은 [[group-presentation|생성원과 관계로 정한 군]]의 (4)에 의해 관계를 지키는 함수 $\{a, b, c\} \to \mathbb{Z}_2$와 하나씩 대응한다. $a$, $b$, $c$의 값이 무엇이든 $\mathbb{Z}_2$는 아벨군이므로 $aba^{-1}b^{-1}$의 값은 $[0]$이고, $c^2$의 값도 $[0]$이다. 곧 모든 함수가 관계를 지키고, 준동형은 $2^3 = 8$개이다.

**3.** 아니다. $a$를 $(1\ 2\ 3)$으로, $b$를 항등치환으로, $c$를 $(1\ 2)$로 보내는 함수 $\{a, b, c\} \to S_3$에서 $aba^{-1}b^{-1}$과 $c^2$의 값은 모두 항등치환이다. 같은 항목의 (3)에 의해 이 함수가 정하는 준동형 $\pi_1(X, x_0) \to S_3$이 있다. 그 상에는 서로 교환되지 않는 $(1\ 2\ 3)$과 $(1\ 2)$가 들어 있다. 아벨군의 준동형에 의한 상은 아벨군이므로 $\pi_1(X, x_0)$은 아벨군이 아니다.
:::

:::exercise[기본군이 유한군이거나 아벨군일 때의 두 조각]
[[van-kampen-theorem|판 카펜 정리]]의 가정과 기호를 쓰고, $U \cap V$가 단일연결이라 하자.

1. $\pi_1(X, x_0)$이 유한군이면 $U$와 $V$ 가운데 적어도 하나는 단일연결임을 보여라.
2. $\pi_1(X, x_0)$이 아벨군이어도 같은 결론이 성립함을 보여라.
3. 1과 2에서 $V$가 단일연결이면 $\pi_1(X, x_0)$은 $\pi_1(U, x_0)$과 동형임을 보여라.
:::

:::solution
"따름의 ($n$)"은 [[van-kampen-consequences|판 카펜 정리의 따름정리]]의 번호이다.

**1.** $U \cap V$가 단일연결이므로 따름의 (1)에 의해 $\pi_1(X, x_0) \cong P \amalg Q$이다. $P$와 $Q$가 둘 다 자명군이 아니라면 [[normal-form-in-free-products|자유곱의 정규형]]의 (4)의 (ii)에 의해 $P \amalg Q$는 무한군이고, 이것은 가정과 어긋난다. 그러므로 $P$나 $Q$는 자명군이다. $P = \pi_1(U, x_0)$이 자명군이면, $U$는 경로연결이므로 [[simply-connected-space|단일연결 공간]]의 (1)에 의해 $U$는 단일연결이다. $Q$가 자명군이면 같은 까닭으로 $V$가 단일연결이다.

**2.** 같은 항목의 (4)의 (ii)는 $P$와 $Q$가 둘 다 자명군이 아니면 $P \amalg Q$가 아벨군이 아니라고도 한다. 따라서 $\pi_1(X, x_0)$이 아벨군이면 $P$나 $Q$는 자명군이고, 1과 같이 $U$나 $V$가 단일연결이다.

**3.** $V$와 $U \cap V$가 모두 단일연결이므로 따름의 (3)에 의해 $(j_U)_* : \pi_1(U, x_0) \to \pi_1(X, x_0)$은 동형사상이다.
:::

:::exercise[3차원 구면을 두 조각으로 나누기]
$\mathbb{C} \times \mathbb{C}$의 부분집합
$$
\begin{aligned}
S &= \{(z, w) : |z|^2 + |w|^2 = 1\}, \\
U &= \{(z, w) \in S : z \ne 0\}, \\
V &= \{(z, w) \in S : w \ne 0\}
\end{aligned}
$$
에 부분공간 위상을 준다. $r = 1/\sqrt{2}$, $x_0 = (r, r)$이라 하자.

1. $U$는 $\mathbb{T} \times \{0\}$으로 변형 수축됨을 보이고, $s$에서의 값이 $\lambda(s) = (r e(s), r)$인 닫힌 연속 경로 $\lambda$의 경로류가 $\pi_1(U, x_0)$을 생성함을 보여라. $\pi_1(U, x_0)$은 어떤 군과 동형인가?
2. $\lambda$는 $V$에서 상수 연속 경로와 경로 호모토픽임을 보여라.
3. $S$는 단일연결임을 [[van-kampen-theorem|판 카펜 정리]]의 (1)만으로 보여라.
4. "$U$, $V$, $U \cap V$가 경로연결이고 $X = U \cup V$가 단일연결이면 $U$와 $V$ 가운데 적어도 하나는 단일연결이다"는 참인가?
:::

:::solution
$e(s) = \exp(2\pi i s)$이고, $S$는 $\mathbb{C} \times \mathbb{C}$에서 온 위상을 갖는다. 좌표마다 연속인 식으로 정한 함수는 [[continuity-of-complex-operations|복소수 연산의 연속]]과 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (2)에 의해 연속이다. $z$와 $w$가 연속이므로 $U$와 $V$는 $S$의 열린집합이다.

**1.** $(z, w) \in U$, $t \in [0, 1]$에 대하여
$$
\begin{aligned}
n_t &= \sqrt{|z|^2 + (1 - t)^2|w|^2}, \\
H((z, w), t) &= \frac{1}{n_t}\bigl(z,\ (1 - t)w\bigr)
\end{aligned}
$$
로 둔다. $z \ne 0$이므로 $n_t > 0$이고, $H$의 값은 $S$의 점이면서 첫째 성분이 $0$이 아니므로 $U$의 점이다. $H$는 연속이다.

- $t = 0$이면 $n_0 = 1$이므로 값은 $(z, w)$이다.
- $t = 1$이면 값은 $(z/|z|, 0) \in \mathbb{T} \times \{0\}$이다.
- $w = 0$이고 $|z| = 1$이면 모든 $t$에서 값이 $(z, 0)$이다.

그러므로 $H$는 $U$에서 $\mathbb{T} \times \{0\}$으로의 변형 수축이고, $H$가 주는 수축사상은 $\rho(z, w) = (z/|z|, 0)$이다. [[homotopy-equivalence|호모토피 동치]]의 (4)와 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (1)에 의해 $\rho_* : \pi_1(U, x_0) \to \pi_1(\mathbb{T} \times \{0\}, (1, 0))$은 동형사상이다. 그런데 $\rho(\lambda(s)) = (e(s), 0)$이고, 이 닫힌 연속 경로의 경로류는 [[fundamental-group-of-circle|원의 기본군]]의 (4)에 의해 오른쪽의 군을 생성한다. 따라서 $[\lambda]$는 $\pi_1(U, x_0)$을 생성하고, $\pi_1(U, x_0) \cong \mathbb{Z}$이다.

**2.** $z$와 $w$의 역할을 바꾸면 $V$는 $\{0\} \times \mathbb{T}$로 변형 수축되고, 그 수축사상은 $\rho'(z, w) = (0, w/|w|)$이다. $\rho'_*$는 $\pi_1(V, x_0)$에서 나가는 동형사상이다. $\rho'(\lambda(s)) = (0, 1)$은 $s$에 따르지 않으므로 $\rho'_*([\lambda])$는 항등원이고, 단사이므로 $[\lambda]$는 $\pi_1(V, x_0)$의 항등원이다.

**3.** 먼저 가정을 확인한다. $S = U \cup V$인 것은 $(0, 0) \notin S$이기 때문이다. $\mathbb{T} \times \{0\}$과 $\{0\} \times \mathbb{T}$가 경로연결이므로 [[deformation-retraction|변형 수축]]의 (3)의 (ii)에 의해 $U$와 $V$는 경로연결이다. $U \cap V$의 점은 $z = \sqrt{u}\,\alpha$, $w = \sqrt{1 - u}\,\beta$ ($\alpha, \beta \in \mathbb{T}$, $0 < u < 1$)로 쓰인다. 곧 $U \cap V$는 경로연결 공간 $(\mathbb{T} \times \mathbb{T}) \times (0, 1)$의 연속 상이므로 경로연결이다([[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (1), [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)).

$\lambda$의 값은 두 성분이 모두 $0$이 아니므로 $\lambda$는 $U \cap V$의 닫힌 연속 경로이다. 1에 의해 $(j_U)_*(P)$는 $S$에서의 경로류 $[\lambda]$로 생성된다. 2에 의해 $\lambda$는 $V$에서, 따라서 $S$에서 상수 연속 경로와 경로 호모토픽이므로 $(j_U)_*(P)$는 자명군이다. 두 성분을 맞바꾸는 위상동형사상은 $U$와 $V$를 맞바꾸고 $x_0$을 고정하므로 $(j_V)_*(Q)$도 자명군이다. 판 카펜 정리의 (1)에 의해 $\pi_1(S, x_0)$은 이 두 군으로 생성되므로 자명군이다. $S$는 공통점을 갖는 두 경로연결 집합의 합집합이므로 경로연결이고([[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (1)), [[simply-connected-space|단일연결 공간]]의 (1)에 의해 단일연결이다.

**4.** 거짓이다. 위의 $S$, $U$, $V$가 반례이다. $S$는 단일연결이지만 $\pi_1(U, x_0) \cong \pi_1(V, x_0) \cong \mathbb{Z}$이므로 $U$도 $V$도 단일연결이 아니다. $U$와 $V$가 모두 단일연결이면 합집합도 단일연결이라는 [[van-kampen-consequences|판 카펜 정리의 따름정리]]의 (5)를 거꾸로 읽을 수 없다. $U \cap V$가 단일연결이라는 가정이 있었다면 앞 문제에 의해 둘 가운데 하나는 단일연결이었을 것이다.
:::

:::exercise[클라인 병에 원판 하나 붙이기]
$\mathbf{K}$, $x_0$, $\alpha$, $\beta$는 [[fundamental-groups-of-torus-and-klein-bottle|원환면과 클라인 병의 기본군의 표시]]의 것이다. $Y$가 $q$를 따라 $\mathbf{K}$에 원판을 붙인 공간이라 하자.

1. $q(1) = x_0$이고 $[q \circ e_0]$이 각각 $[\alpha]$, $[\beta]$, $[\alpha]^2$일 때 $\pi_1(Y, x_0)$은 각각 어떤 군과 동형인가?
2. $q$를 어떻게 잡아도 $Y$는 단일연결이 아님을 보여라.
:::

:::solution
"붙이기의 ($n$)"은 [[attaching-a-disk|원판을 붙인 공간의 기본군]]의 번호이고, "바꾸기의 ($n$)"은 [[changing-a-presentation|표시를 바꾸는 방법]]의 번호이다. $\pi_1(\mathbf{K}, x_0)$은 $a$에서 $[\alpha]$, $b$에서 $[\beta]$를 값으로 하는 함수로 표시 $\langle a, b \mid aba^{-1}b = 1 \rangle$을 갖는다.

**1.** 붙이기의 (4)에 의해 $\pi_1(Y, x_0)$은 이 표시에 관계 $w = 1$을 하나 더한 표시를 갖는다. $w$는 차례로 $a$, $b$, $a^2$이다.

- $w = a$이면 $a$에 $\varepsilon$을 넣어 생성원 $a$를 지운다(바꾸기의 (4)). $aba^{-1}b$는 $b^2$이 되므로 군은 $\langle b \mid b^2 = 1 \rangle$, 곧 $\mathbb{Z}_2$와 동형이다.
- $w = b$이면 생성원 $b$를 지운다. $aba^{-1}b$는 $\varepsilon$이 되므로 군은 $\langle a \mid \ \rangle$, 곧 $\mathbb{Z}$와 동형이다.
- $w = a^2$이면 관계 $aba^{-1}b = 1$은 $aba^{-1} = b^{-1}$과 같은 관계이므로(바꾸기의 (1)의 (ii)) 군은
$$
\langle a, b \mid a^2 = 1,\ aba^{-1} = b^{-1} \rangle
$$
이다. [[infinite-dihedral-group|무한 이면체군]]의 (4)의 (i)에서 두 글자의 이름을 맞바꾼 것이므로 $\operatorname{D}_\infty$와 동형이다.

**2.** $\mathbf{K}$는 경로연결이므로 $x_0$에서 $q(1)$로 가는 $\mathbf{K}$의 연속 경로 $\sigma$가 있다. $[\sigma][q \circ e_0][\sigma^-]$는 $\pi_1(\mathbf{K}, x_0)$의 원소이므로 어떤 $w \in F(\{a, b\})$의 값이다. 붙이기의 (5)에 의해 $\pi_1(Y, x_0)$은 표시
$$
\langle a, b \mid aba^{-1}b,\ w \rangle
$$
를 갖는다. $w$의 $a$, $b$에 대한 지수 합을 $k$, $l$이라 하자. $aba^{-1}b$의 지수 합은 $0$과 $2$이므로 [[abelianization-of-a-presentation|표시의 아벨화]]의 (4)의 행렬은
$$
A = \begin{pmatrix} 0 & k \\ 2 & l \end{pmatrix}, \qquad \det A = -2k
$$
이다. 그 항목의 (5)의 (ii)에 의해, $k = 0$이면 아벨화는 무한군이고 $k \ne 0$이면 아벨화의 원소는 $2|k|$개이다. 어느 경우에도 아벨화는 원소가 하나인 군이 아니다. 따라서 $\pi_1(Y, x_0)$도 자명군이 아니고 $Y$는 단일연결이 아니다.
:::

:::exercise[아벨화가 같은 두 공간]
$\mathbf{W}_2$, $b_2$, $a_1$, $a_2$는 [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 것이다. $Y_1$은 $q_1$을 따라, $Y_2$는 $q_2$를 따라 $\mathbf{W}_2$에 원판을 붙인 공간이고 $q_1(1) = q_2(1) = b_2$이며
$$
\begin{aligned}
[q_1 \circ e_0] &= a_1^2 a_2^3, \\
[q_2 \circ e_0] &= a_1 a_2^3
\end{aligned}
$$
이라 하자.

1. $\pi_1(Y_1, b_2)$와 $\pi_1(Y_2, b_2)$의 아벨화는 모두 $\mathbb{Z}$와 동형임을 보여라.
2. $\pi_1(Y_2, b_2) \cong \mathbb{Z}$임을 보여라.
3. $Y_1$과 $Y_2$는 호모토피 동치가 아님을 보여라.
:::

:::solution
$\{a_1, a_2\}$가 $\pi_1(\mathbf{W}_2, b_2)$의 자유 기저이므로 이 군은 표시 $\langle a, b \mid \ \rangle$을 갖는다. [[attaching-a-disk|원판을 붙인 공간의 기본군]]의 (4)에 의해
$$
\begin{aligned}
\pi_1(Y_1, b_2) &\cong \langle a, b \mid a^2b^3 = 1 \rangle, \\
\pi_1(Y_2, b_2) &\cong \langle a, b \mid ab^3 = 1 \rangle
\end{aligned}
$$
이다.

**1.** [[abelianization-of-a-presentation|표시의 아벨화]]의 (2)에 의해 두 아벨화는 $\mathbb{Z} \times \mathbb{Z}$를 각각 $(2, 3)$과 $(1, 3)$이 생성하는 부분군으로 나눈 몫군이다. 준동형 $f_1, f_2 : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$를
$$
\begin{aligned}
f_1(k, l) &= 3k - 2l, \\
f_2(k, l) &= 3k - l
\end{aligned}
$$
로 정한다. $f_1(1, 1) = 1$, $f_2(0, -1) = 1$이므로 둘 다 전사이다. $3k = 2l$이면 $k$는 짝수이고, $k = 2m$으로 두면 $l = 3m$이므로 $f_1$의 핵은 $(2, 3)$이 생성하는 부분군이다. $3k = l$이면 $(k, l) = k(1, 3)$이므로 $f_2$의 핵은 $(1, 3)$이 생성하는 부분군이다. [[first-isomorphism-theorem|제1 동형 정리]]에 의해 두 몫군은 모두 $\mathbb{Z}$와 동형이다.

**2.** 관계 $ab^3 = 1$은 $a = b^{-3}$과 같은 관계이다. [[changing-a-presentation|표시를 바꾸는 방법]]의 (4)로 $a$에 $b^{-3}$을 넣어 생성원 $a$를 지우면 남는 관계는 $b^{-3}b^3 = \varepsilon$뿐이므로 군은 $\langle b \mid \ \rangle \cong \mathbb{Z}$이다.

**3.** $a$를 $(1\ 2)$로, $b$를 $(1\ 2\ 3)$으로 보내면 $a^2$과 $b^3$의 값이 모두 항등치환이므로 관계 $a^2b^3 = 1$을 지킨다. [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해 준동형 $\pi_1(Y_1, b_2) \to S_3$이 있고, 그 상에는 서로 교환되지 않는 $(1\ 2)$와 $(1\ 2\ 3)$이 들어 있다. 그러므로 $\pi_1(Y_1, b_2)$는 아벨군이 아니다.

$Y_1$에서 $Y_2$로의 호모토피 동치사상 $f$가 있다면 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)에 의해 $\pi_1(Y_1, b_2) \cong \pi_1(Y_2, f(b_2))$이다. $Y_2$는 경로연결이므로 오른쪽은 $\pi_1(Y_2, b_2) \cong \mathbb{Z}$와 동형이고 아벨군이다. 이것은 모순이다. 아벨화만 보아서는 두 공간을 가릴 수 없었다.
:::

:::exercise[원판 셋 가운데 하나를 뺄 때]
$S = \{a, b\}$라 하고, 관계 $a^2$, $b^2$, $(ab)^3$ 가운데 몇 개를 골라 만든 유한 표시에 [[groups-as-fundamental-groups|유한 표시를 갖는 군과 기본군]]의 (2)를 써서 공간을 얻는다. 세 관계를 모두 쓴 공간을 $X$, 관계 $a^2$만 뺀 공간을 $X_1$, $b^2$만 뺀 공간을 $X_2$, $(ab)^3$만 뺀 공간을 $X_3$이라 하자.

1. $X$는 어떤 $\mathbb{R}^N$ 안에 놓이는가? $X$의 기본군의 원소는 몇 개인가?
2. $X_1$, $X_2$, $X_3$의 기본군은 모두 무한군임을 보여라.
3. $X_1$, $X_2$, $X_3$ 가운데 기본군이 서로 동형인 것을 모두 찾아라.
:::

:::solution
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호이고, "예의 ($n$)"은 [[free-product-examples|자유곱의 예]]의 번호이다.

**1.** 생성원이 둘이고 관계가 셋이므로 $N = 2 \cdot 2 + 3 \cdot 3 = 13$이다. 기본군은
$$
\langle a, b \mid a^2 = 1,\ b^2 = 1,\ (ab)^3 = 1 \rangle
$$
과 동형이고, [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (5)에 의해 이것은 $S_3$과 동형이다. 원소는 $6$개이다.

**2.** 세 기본군을 차례로 $G_1$, $G_2$, $G_3$이라 하자.

$G_3 \cong \langle a, b \mid a^2 = 1,\ b^2 = 1 \rangle$이고, 예의 (3)에 의해 $G_3 \cong \mathbb{Z}_2 \amalg \mathbb{Z}_2$이다.

$G_1 \cong \langle a, b \mid b^2 = 1,\ (ab)^3 = 1 \rangle$이다. $E = \langle c, b \mid c^3 = 1,\ b^2 = 1 \rangle$이라 하자. $a$를 $cb^{-1}$로, $b$를 $b$로 보내면 $ab$는 $c$로 가므로 두 관계의 값은 $b^2$과 $c^3$이다. $c$를 $ab$로, $b$를 $b$로 보내면 두 관계의 값은 $(ab)^3$과 $b^2$이다. 표시의 (8)에 의해 두 준동형 $G_1 \to E$와 $E \to G_1$이 있고, 두 가지 순서의 합성은 생성원을 모두 고정하므로 항등함수이다. 예의 (3)에 의해
$$
G_1 \cong E \cong \mathbb{Z}_3 \amalg \mathbb{Z}_2
$$
이다.

$G_2 \cong \langle a, b \mid a^2 = 1,\ (ab)^3 = 1 \rangle$에서는 $a$를 $a$로, $b$를 $a^{-1}c$로 보내고 거꾸로 $c$를 $ab$로 보내어 같은 방법으로 $G_2 \cong \mathbb{Z}_2 \amalg \mathbb{Z}_3$을 얻는다.

세 군은 모두 자명군이 아닌 두 군의 자유곱과 동형이므로 [[normal-form-in-free-products|자유곱의 정규형]]의 (4)의 (ii)에 의해 무한군이다. 원판 셋이 모두 있어야 기본군이 유한군이 된다.

**3.** 자유곱의 두 군을 맞바꾸어도 동형이므로([[free-product-of-groups|자유곱]]의 (5)) $G_1 \cong G_2$이다. $\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 $\mathbb{Z}_2 \amalg \mathbb{Z}_2$는 예의 (6)의 (ii)에 의해 동형이 아니다. 그러므로 기본군이 동형인 것은 $X_1$과 $X_2$뿐이다.
:::

:::exercise[기본군의 준동형을 유도하는 연속함수 만들기]
$Z$가 위상공간이고 $z_0 \in Z$라 하자. $\mathbf{W}_n$, $b_n$은 [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 것이고, $\mathbf{M}_n$은 [[circle-with-a-disk-attached|원에 원판을 n바퀴로 붙인 공간]]의 것이다.

1. 모든 준동형 $f : \pi_1(\mathbf{W}_n, b_n) \to \pi_1(Z, z_0)$에 대하여, $h(b_n) = z_0$이고 $h_* = f$인 연속함수 $h : \mathbf{W}_n \to Z$가 있음을 보여라.
2. $n \ge 1$이면 모든 준동형 $f : \pi_1(\mathbf{M}_n, (1, 0)) \to \pi_1(Z, z_0)$에 대하여, $h(1, 0) = z_0$이고 $h_* = f$인 연속함수 $h : \mathbf{M}_n \to Z$가 있음을 보여라.
3. $m$, $n$이 자연수라 하자. $h(1, 0) = (1, 0)$인 연속함수 $h : \mathbf{M}_n \to \mathbf{M}_m$이 유도하는 준동형 $h_*$는 모두 몇 가지인가? $(n, m)$이 $(2, 3)$일 때와 $(4, 6)$일 때의 답을 적어라.
:::

:::solution
"쐐기의 ($n$)"은 원 $n$개의 쐐기공간의 기본군의 번호이다. $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (3)에 의해 몫사상이고, $e_0(s) = e_0(s')$인 것은 $s = s'$이거나 $s, s' \in \{0, 1\}$일 때이다. 그래서 $\gamma$가 $z_0$에서의 $Z$의 닫힌 연속 경로이면 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $g \circ e_0 = \gamma$인 연속함수 $g : \mathbb{T} \to Z$가 있다. $e_0 = \eta_1$이고 $g(1) = z_0$이다. 이것을 $\gamma$가 정하는 함수라 하자.

**1.** $1 \le k \le n$마다 $f(a_k)$에 드는 닫힌 연속 경로를 $\gamma_k$, $\gamma_k$가 정하는 함수를 $g_k$라 하자. $h_n \circ u_k = g_k$ ($1 \le k \le n$)이고 $h_n(b_n) = z_0$인 연속함수 $h_n : \mathbf{W}_n \to Z$가 있음을 $n$에 대한 귀납법으로 보인다.

$n = 0$이면 $\mathbf{W}_0 = \{b_0\}$이므로 $b_0$을 $z_0$으로 보내면 된다. $n$에서 그런 $h_n$이 있다고 하고 $n + 1$을 보자. $h_n(b_n) = z_0 = g_{n+1}(1)$이므로 [[wedge-of-spaces|쐐기공간과 그 기본군]]의 (2)에 의해, $\mathbf{W}_n$ 쪽에서는 $h_n$이고 $\mathbb{T}$ 쪽에서는 $g_{n+1}$인 연속함수 $h' : \mathbf{W}_n \vee \mathbb{T} \to Z$가 있다. $h_{n+1} = h' \circ J_n$으로 둔다. 쐐기의 (2)의 (ii)의 $J_n$은 $k \le n$이면 $u_k(w)$를 $(u_k(w), 1)$로, $u_{n+1}(w)$를 $(b_n, w)$로, $b_{n+1}$을 $(b_n, 1)$로 보낸다(괄호 안의 $u_k$는 $\mathbf{W}_n$으로 가는 것이다). 그러므로 $h_{n+1}$은 원하는 함수이다.

$h = h_n$으로 두면 모든 $k$에서
$$
\begin{aligned}
h_*(a_k) &= [h \circ u_k \circ \eta_1] \\
&= [g_k \circ e_0] \\
&= [\gamma_k] = f(a_k)
\end{aligned}
$$
이다. $\{a_1, \dots, a_n\}$은 $\pi_1(\mathbf{W}_n, b_n)$을 생성하므로(쐐기의 (4)) $h_* = f$이다.

**2.** $D = \{z \in \mathbb{C} : |z| \le 1\}$이고, $\mathbb{T}'$, $c$, $\mu_n$은 $\mathbf{M}_n$의 항목의 것이다. $f([c \circ \eta_1])$에 드는 닫힌 연속 경로 $\gamma$를 잡고 $g : \mathbb{T} \to Z$를 $\gamma$가 정하는 함수라 하자. $\mathbf{M}_n$의 항목의 (2)에 의해 $[c \circ \eta_1]^n$은 항등원이므로 $[\gamma]^n$도 항등원이다. $[\eta_1]^n = [\eta_n]$이므로
$$
[g \circ \eta_n] = g_*([\eta_1])^n = [\gamma]^n
$$
이고, $g \circ \eta_n$에서 $z_0$의 상수 연속 경로로의 경로 호모토피 $F : [0, 1] \times [0, 1] \to Z$가 있다. 곧
$$
\begin{aligned}
F(s, 0) &= g(\eta_n(s)), \\
F(s, 1) &= z_0, \\
F(0, t) &= F(1, t) = z_0
\end{aligned}
$$
이다.

$\Theta(s, t) = (1 - t)e_0(s)$로 정한 함수 $\Theta : [0, 1] \times [0, 1] \to D$는 연속인 전사이고, 콤팩트 공간에서 하우스도르프 공간으로 가므로 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)에 의해 몫사상이다. $\Theta(s, t) = \Theta(s', t')$이면 절댓값을 견주어 $t = t'$이고, $t = 1$이거나 $e_0(s) = e_0(s')$이다. 어느 경우에도 위의 식에서 $F(s, t) = F(s', t')$이다. 따라서 $G \circ \Theta = F$인 연속함수 $G : D \to Z$가 있다. $z = e_0(s) \in \mathbb{T}$이면
$$
\begin{aligned}
G(z) &= F(s, 0) = g(\eta_n(s)) \\
&= g(z^n)
\end{aligned}
$$
이다.

$z \in \mathbb{T}$이면 $\mu_n(z) = (z^n, 0)$이므로, $\mathbb{T}'$ 위의 연속함수 $g \circ c^{-1}$은 $(g \circ c^{-1})(\mu_n(z)) = g(z^n) = G(z)$를 만족한다. $\mathbf{M}_n$은 $\mu_n$을 따라 $\mathbb{T}'$에 원판을 붙인 공간이므로 [[attaching-a-disk|원판을 붙인 공간의 기본군]]의 (1)의 (iii)에 의해 $\mathbb{T}'$에서 $g \circ c^{-1}$과 같은 연속함수 $h : \mathbf{M}_n \to Z$가 있다. $h(1, 0) = g(1) = z_0$이고
$$
\begin{aligned}
h_*([c \circ \eta_1]) &= [g \circ \eta_1] = [\gamma] \\
&= f([c \circ \eta_1])
\end{aligned}
$$
이다. $[c \circ \eta_1]$은 기본군을 생성하므로 $h_* = f$이다.

**3.** 2에 의해 이런 $h_*$는 정확히 준동형 $\pi_1(\mathbf{M}_n, (1, 0)) \to \pi_1(\mathbf{M}_m, (1, 0))$ 전체이다. 앞의 군은 표시 $\langle a \mid a^n = 1 \rangle$을 가지므로 [[group-presentation|생성원과 관계로 정한 군]]의 (4)에 의해 그 개수는 $x^n$이 항등원인 $x \in \pi_1(\mathbf{M}_m, (1, 0))$의 개수이다. 뒤의 군은 원소가 $m$개인 순환군이다. $d = \gcd(m, n)$이라 하자. $x^m$은 늘 항등원이므로 $x^n$이 항등원인 것은 $x$의 위수가 $m$과 $n$을 모두 나눌 때, 곧 $x^d$이 항등원일 때이다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)와 (2)에 의해 그런 $x$는 $d$개이다. 따라서 답은
$$
\gcd(m, n)
$$
가지이다.

$(n, m) = (2, 3)$이면 $1$가지이다. 사영평면과 위상동형인 $\mathbf{M}_2$에서 $\mathbf{M}_3$으로 가는 밑점을 지키는 연속함수는 모두 자명한 준동형을 유도한다. $(n, m) = (4, 6)$이면 $2$가지이다.
:::
