---
title: 극대 토랄 부분대수의 중심화
title_en: Centralizer of a Maximal Toral Subalgebra
aliases: [극대 토랄 부분대수는 자기 자신을 중심화한다, 극대 토랄 부분대수의 킬링 형식, self-centralizing maximal toral subalgebra, Cartan subalgebra of a semisimple Lie algebra]
kind: theorem
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 유한차원 복소 반단순 리 대수의 극대 토랄 부분대수 𝔱 와 교환하는 원소는 𝔱 의 원소뿐이고, 킬링 형식을 𝔱 로 제한한 것은 비퇴화이다. 토랄 부분대수가 극대인지는 자기 자신을 중심화하는지로 판정된다.
requires: [dimension-over-a-field, invariant-subspace-over-a-field, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, nilpotent-lie-algebra, triangular-matrix-lie-algebras, common-kernel-of-nilpotent-maps, engel-theorem, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, semisimple-iff-killing-form-nondegenerate, irreducible-linear-lie-algebra, commuting-diagonalizable-maps-over-c, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, toral-subalgebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.2 Toral subalgebras, Proposition 19.6 의 (iv), Corollary 19.7, p.95; 19.3 Cartan subalgebras, Definition 19.8 과 그 뒤의 문장, Theorem 19.10 과 그 증명, p.95–96"
    checked: original
    note: "출처 Theorem 19.10 이 (1)이다. 출처는 중심화 g_0 가 가약(reductive)이면서 멱영이므로 가환이라고 짧게 말한다. 이 항목은 가약 리 대수라는 개념을 쓰지 않고, 킬링 형식을 𝔱 로 제한한 것이 비퇴화라는 것((2))을 먼저 보인 뒤 멱영 리 대수의 중심의 원소를 조르당 분해하여 가환을 얻는다. ad-멱영인 원소가 g_0 전체와 직교한다는 마지막 단계는 출처와 같다. Definition 19.8 은 g_0 = h 인 토랄 부분대수를 카르탕 부분대수라 정의하고, 그 뒤의 문장과 Theorem 19.10 을 합친 것이 (3)이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.1 Weights and weight spaces, Remark 2.1.11, p.51–52"
    checked: original
    note: "대각성분이 서로 다른 대각행렬이 하나 있으면 대각행렬로 된 부분대수가 자기 자신을 중심화한다는 판정이다. sl_n 에서 드는 행렬은 n = 3 일 때 diag(1, 2, −3) 이고, 예 '$\\mathfrak{sl}_3(\\mathbb{C})$의 대각행렬' 과 확인 질문 '$h \\in \\mathfrak{t}$ 하나만으로 $C_L(h) = \\mathfrak{t}$가 되는가?' 에 나오는 행렬과 같다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras, Definition 6.23, Theorem 6.25, p.115"
    checked: original
    note: "출처는 카르탕 부분대수를 극대 가환이고 모든 원소의 ad 가 대각화 가능한 부분공간으로 정의한다. 자기 자신을 중심화하는 토랄 부분대수라는 말과 같다. 존재와, 두 카르탕 부분대수가 자기동형사상으로 옮겨진다는 것은 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이라 하자. $L = \{0_L\}$도 허락한다. 토랄 부분대수와 극대 토랄 부분대수는 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], 중심화 부분 리 대수 $C_L(S)$와 정규화 부분 리 대수 $N_L(M)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 킬링 형식 $\operatorname{Kil}_L$은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 것이다. $\mathfrak{t}$가 $L$의 극대 토랄 부분대수라 하자.

1. (자기 중심화) $C_L(\mathfrak{t}) = \mathfrak{t}$이다.
2. (킬링 형식의 제한) $h \in \mathfrak{t}$이고 모든 $h' \in \mathfrak{t}$에서 $\operatorname{Kil}_L(h, h') = 0$이면 $h = 0_L$이다. 곧 $\operatorname{Kil}_L$을 $\mathfrak{t} \times \mathfrak{t}$로 제한한 대칭 쌍선형 범함수는 비퇴화이다.
3. (판정) $L$의 토랄 부분대수 $T$가 극대인 것은 정확히 $C_L(T) = T$일 때이다.
4. (따름) $A$가 $L$의 가환인 부분 리 대수이고 $\mathfrak{t} \subseteq A$이면 $A = \mathfrak{t}$이다. 또 $N_L(\mathfrak{t}) = \mathfrak{t}$이다.
:::

:::english
Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$; $L = \{0_L\}$ is allowed. Let $\mathfrak{t}$ be a maximal toral subalgebra of $L$.

1. (Self-centralizing) $C_L(\mathfrak{t}) = \mathfrak{t}$.
2. (Restriction of the Killing form) If $h \in \mathfrak{t}$ and $\operatorname{Kil}_L(h, h') = 0$ for all $h' \in \mathfrak{t}$, then $h = 0_L$. That is, the symmetric bilinear functional obtained by restricting $\operatorname{Kil}_L$ to $\mathfrak{t} \times \mathfrak{t}$ is nondegenerate.
3. (Criterion) A toral subalgebra $T$ of $L$ is maximal exactly when $C_L(T) = T$.
4. (Consequences) If $A$ is an abelian Lie subalgebra of $L$ and $\mathfrak{t} \subseteq A$, then $A = \mathfrak{t}$. Moreover $N_L(\mathfrak{t}) = \mathfrak{t}$.
:::

## 직관

극대라는 말은 "토랄인 것 가운데 더 키울 수 없다"는 뜻입니다. (1)은 더 센 말을 합니다. $\mathfrak{t}$와 교환하는 원소라면 ad-대각화 가능인지 따지지 않아도 이미 $\mathfrak{t}$에 들어 있습니다.

$\mathfrak{t}$와 교환하는 원소 $x$를 하나 잡고 조르당 분해 $x = x_s + x_n$을 합시다. 두 조각도 $\mathfrak{t}$와 교환합니다. 대각화 가능한 조각 $x_s$는 극대성 때문에 $\mathfrak{t}$에 들어갑니다. 남은 것은 멱영인 조각 $x_n$이 없다는 것을 보이는 일입니다.

여기서 킬링 형식이 일을 합니다. $x_n$이 중심화 $C_L(\mathfrak{t})$의 모든 원소와 교환한다면, $\operatorname{ad}(x_n)$과 다른 $\operatorname{ad}(y)$의 합성이 멱영이므로 대각합이 $0$입니다. 곧 $x_n$은 $C_L(\mathfrak{t})$ 전체와 직교합니다. 그런데 킬링 형식은 $C_L(\mathfrak{t})$에서 비퇴화이므로 그런 원소는 $0$뿐입니다. 이 논법을 쓰려면 $C_L(\mathfrak{t})$가 가환이라는 것을 먼저 알아야 하고, 증명의 가운데 부분이 그 일을 합니다.

(2)는 뒤에서 $\mathfrak{t}$ 위의 범함수를 $\mathfrak{t}$의 원소로 바꾸는 데 쓰입니다. $\mathfrak{t}$가 $L$의 아이디얼은 아니어도, 킬링 형식을 제한한 것이 정보를 잃지 않습니다.

## 증명

:::idea
$C = C_L(\mathfrak{t})$라 하자. $\operatorname{Kil}_L$은 $C$에서 비퇴화이다. $C$의 원소의 대각화 가능 부분은 $\mathfrak{t}$에 들고, $C$ 전체와 교환하는 ad-멱영인 원소는 $C$ 전체와 직교하므로 $0_L$이다. 이 둘로 (2), $C$의 멱영, $C$의 가환, $C = \mathfrak{t}$를 차례로 얻는다.
:::

:::hint
$\lambda \ne 0$이면 $L_0 = C$와 $L_\lambda$는 킬링 형식에 관하여 직교한다([[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (5)의 (iii)).
:::

:::hint
$C$가 가환이 아니라면, 멱영 리 대수 $C$의 아이디얼 $[C, C]$는 $C$의 중심과 $\{0_L\}$ 밖에서 만난다. 거기서 원소를 하나 잡아 조르당 분해한다.
:::

:::proof
"토랄의 (n)"은 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], "교환의 (n)"은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], "조르당의 (n)"은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]]의 (n)이다. $x \in L$의 추상 조르당 분해를 $x = x_s + x_n$으로 쓴다(조르당의 (3)). $C = C_L(\mathfrak{t})$라 하자. $C$는 $L$의 부분 리 대수이고 $\mathfrak{t} \subseteq C$이다(토랄의 (2)).

**1단계. $x \in C$이고 모든 $y \in C$에서 $\operatorname{Kil}_L(x, y) = 0$이면 $x = 0_L$이다.** $C = L_0$이다. $\lambda \in \mathfrak{t}^\vee$이고 $\lambda \ne 0$이면 토랄의 (5)의 (iii)에 의해 $x$는 $L_\lambda$의 모든 원소와 직교하고, 가정에 의해 $L_0$의 모든 원소와 직교한다. 토랄의 (5)의 (i)에 의해 $L$의 원소는 이런 $L_\lambda$, $L_0$의 원소의 합이므로 $x$는 $L$ 전체와 직교한다. [[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)에 의해 $\operatorname{Kil}_L$은 비퇴화이므로 $x = 0_L$이다.

**2단계. $x \in C$이면 $x_s \in \mathfrak{t}$이고 $x_n \in C$이다.** 모든 $h \in \mathfrak{t}$에서 $[x, h] = 0_L$이므로 조르당의 (4)의 (i)에 의해 $[x_s, h] = [x_n, h] = 0_L$이다. 곧 $x_s, x_n \in C$이다. $x_s$는 ad-대각화 가능이므로 토랄의 (3)에 의해 $x_s \in \mathfrak{t}$이다.

**3단계. $z \in C$가 ad-멱영이고 모든 $y \in C$에서 $[z, y] = 0_L$이면 $z = 0_L$이다.** $y \in C$이면 $\operatorname{ad}(z)$와 $\operatorname{ad}(y)$는 교환하고 $\operatorname{ad}(z)$는 멱영사상이므로, 교환의 (5)의 (iii)에 의해 $\operatorname{ad}(z) \circ \operatorname{ad}(y)$는 멱영사상이다. [[engel-theorem|엥겔 정리]]의 (3)에 의해 그 대각합 $\operatorname{Kil}_L(z, y)$는 $0$이다. 1단계에 의해 $z = 0_L$이다.

**4단계. (2)의 증명.** $h \in \mathfrak{t}$가 $\mathfrak{t}$의 모든 원소와 직교한다고 하자. $x \in C$이면 2단계에 의해 $x_s \in \mathfrak{t}$이므로 $\operatorname{Kil}_L(h, x_s) = 0$이다. 또 $x_n \in C$이므로 $[h, x_n] = 0_L$이고 $\operatorname{ad}(x_n)$은 멱영사상이다. 3단계와 같은 까닭으로 $\operatorname{Kil}_L(h, x_n) = 0$이다. 따라서 $\operatorname{Kil}_L(h, x) = 0$이고, 1단계에 의해 $h = 0_L$이다.

**5단계. $C$는 멱영 리 대수이다.** $x \in C$라 하자. $x_s \in \mathfrak{t}$는 $C$의 모든 원소와 교환하므로 $y \in C$이면 $[x, y] = [x_n, y]$이다. 곧 리 대수 $C$에서 $x$의 딸림 사상은 멱영사상 $\operatorname{ad}(x_n)$을 불변 부분공간 $C$로 제한한 것이고, 이것도 멱영사상이다([[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (1)의 (iii)). 엥겔 정리의 (4)의 (i)을 리 대수 $C$에 쓴다.

**6단계. $\mathfrak{t} \cap [C, C] = \{0_L\}$이다.** $h \in \mathfrak{t}$이고 $y, z \in C$이면 $[h, y] = 0_L$이므로 불변성([[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (2))에 의해
$$
\begin{aligned}
\operatorname{Kil}_L(h, [y, z]) &= \operatorname{Kil}_L([h, y], z) \\
&= 0
\end{aligned}
$$
이다. 따라서 $\mathfrak{t}$의 모든 원소는 $[C, C]$의 모든 원소와 직교한다. $h_0 \in \mathfrak{t} \cap [C, C]$이면 $h_0$은 $\mathfrak{t}$의 모든 원소와 직교하고, 4단계에 의해 $h_0 = 0_L$이다.

**7단계. $C$는 가환이다.** 가환이 아니라 하자. 그러면 $[C, C]$는 멱영 리 대수 $C$의 $\{0_L\}$이 아닌 아이디얼이므로, [[nilpotent-lie-algebra|멱영 리 대수]]의 (5)에 의해 $z \ne 0_L$인 $z \in [C, C] \cap Z(C)$가 있다. 모든 $y \in C$에서 $[z, y] = 0_L$이므로 조르당의 (4)의 (i)에 의해 $[z_n, y] = 0_L$이다. 2단계에 의해 $z_n \in C$이고 $z_n$은 ad-멱영이므로, 3단계에 의해 $z_n = 0_L$이다. 따라서 $z = z_s \in \mathfrak{t}$이고 $z \in \mathfrak{t} \cap [C, C] = \{0_L\}$이다. 이것은 $z \ne 0_L$에 어긋난다.

**8단계. (1)의 증명.** $x \in C$라 하자. 7단계에 의해 모든 $y \in C$에서 $[x, y] = 0_L$이므로 $[x_n, y] = 0_L$이고, 3단계에 의해 $x_n = 0_L$이다. 따라서 $x = x_s \in \mathfrak{t}$이다. 곧 $C = \mathfrak{t}$이다.

**3의 증명.** 극대이면 (1)이다. 거꾸로 $C_L(T) = T$이고 $T'$이 $T \subseteq T'$인 토랄 부분대수라 하자. $T'$은 가환이므로(토랄의 (2)) $T' \subseteq C_L(T) = T$이다. 따라서 $T' = T$이다.

**4의 증명.** $A$는 가환이고 $\mathfrak{t}$를 포함하므로 $A \subseteq C_L(\mathfrak{t}) = \mathfrak{t}$이다. $x \in N_L(\mathfrak{t})$이고 $h \in \mathfrak{t}$이면 $[h, x] = -[x, h] \in \mathfrak{t}$이고 $\mathfrak{t}$는 가환이므로 $\operatorname{ad}(h)(\operatorname{ad}(h)x) = 0_L$이다. $T_h = \operatorname{ad}(h)$는 대각화 가능이므로 교환의 (1)에 의해 $L$은 서로 다른 복소수 $\mu_1, \dots, \mu_s$에 대한 $\operatorname{Ker}(T_h - \mu_k i_L)$들의 내부 직합이다. $x$의 성분을 $x_k$라 하면 모든 $k$에서 $\mu_k^2 x_k = 0_L$이므로 $\mu_k x_k = 0_L$이고, $[h, x] = \sum_{k=1}^{s} \mu_k x_k = 0_L$이다. 곧 $x \in C_L(\mathfrak{t}) = \mathfrak{t}$이다. $\mathfrak{t} \subseteq N_L(\mathfrak{t})$는 $\mathfrak{t}$가 부분 리 대수라는 것이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_3(\mathbb{C})$의 대각행렬]
$\mathfrak{sl}_3(\mathbb{C})$는 반단순입니다([[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (5)). $\mathfrak{t}$가 그 대각행렬 전체라 합시다. $h = \operatorname{diag}(h_1, h_2, h_3)$이면 $[h, A]$의 $(i, j)$ 성분은 $(h_i - h_j)a_{i,j}$입니다. $h = \operatorname{diag}(1, 2, -3)$으로 두면 $A$가 $\mathfrak{t}$와 교환할 때 $i \ne j$인 $a_{i,j}$가 모두 $0$이므로 $C_L(\mathfrak{t}) = \mathfrak{t}$입니다. $\operatorname{Kil}(A, B) = 6 \operatorname{tr}(AB)$이므로(불변 형식과 킬링 형식의 (8)) $\mathfrak{t}$의 기저 $\operatorname{diag}(1, -1, 0)$, $\operatorname{diag}(0, 1, -1)$에 관한 제한의 행렬은
$$
\begin{pmatrix} 12 & -6 \\ -6 & 12 \end{pmatrix}
$$
이고 행렬식은 $108$입니다. (2)가 말하는 대로 비퇴화입니다.
:::

:::counterexample[킬링 형식의 제한이 비퇴화인데 극대가 아닌 토랄 부분대수]
$\mathfrak{sl}_3(\mathbb{C})$에서 $Z = \operatorname{diag}(1, 1, -2)$로 생성된 $1$차원 부분공간 $T$는 토랄 부분대수입니다. $\operatorname{Kil}(Z, Z) = 6 \cdot 6 = 36$이므로 $T$로 제한한 킬링 형식은 비퇴화입니다. 그러나 $T$는 $2$차원인 대각행렬 전체에 들어 있으므로 극대가 아닙니다. 이때 $C_L(T)$는 왼쪽 위의 $2 \times 2$ 토막과 $(3, 3)$ 성분 밖이 모두 $0$인 행렬 전체이고 $4$차원입니다. 극대인지는 (2)의 조건이 아니라 (3)의 조건으로 판정합니다.
:::

:::counterexample[자기 자신을 중심화하지만 토랄이 아닌 부분 리 대수]
$\mathfrak{sl}_2(\mathbb{C})$의 기저 $H, X, Y$([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6))에서 $X$와 교환하는 원소는 $X$의 스칼라배뿐입니다. 곧 $M = \operatorname{span}_{\mathbb{C}}(X)$는 $C_L(M) = M$을 만족하고 가환입니다. 그러나 $\operatorname{Kil}(X, X) = 4 \operatorname{tr}(XX) = 0$이므로 킬링 형식을 $M$으로 제한한 것은 비퇴화가 아닙니다. $X$는 ad-대각화 가능이 아니기 때문에 (1)과 (2)를 $M$에 쓸 수 없습니다.
:::

:::counterexample[반단순이 아닌 경우]
$L = \mathfrak{n}_3(\mathbb{C})$가 $3 \times 3$ [[triangular-matrix-lie-algebras|순위삼각행렬]] 전체라 합시다. $L$은 멱영이므로 모든 $\operatorname{ad}(x)$가 멱영사상이고, 따라서 $x$가 ad-대각화 가능인 것은 $\operatorname{ad}(x)$가 영사상일 때, 곧 $x$가 중심에 들 때뿐입니다. 극대 토랄 부분대수 $\mathfrak{t}$는 중심 $\operatorname{span}_{\mathbb{C}}(E_{1,3})$이고 $C_L(\mathfrak{t}) = L$은 $3$차원입니다. (1)이 성립하지 않습니다. 또 $L$에서는 괄호를 두 번 하면 언제나 $O$이므로 $\operatorname{ad}(x) \circ \operatorname{ad}(y)$가 영사상이고, $\operatorname{Kil}_L$의 모든 값이 $0$입니다. (2)도 성립하지 않습니다.
:::

## 확인 질문

:::check[$h \in \mathfrak{t}$ 하나만으로 $C_L(h) = \mathfrak{t}$가 되는가?]
$h$에 따라 다릅니다. $\mathfrak{sl}_3(\mathbb{C})$의 대각행렬 가운데 $\operatorname{diag}(1, 2, -3)$은 됩니다. $\operatorname{diag}(1, 1, -2)$는 $E_{1,2}$와도 교환하므로 되지 않습니다. (1)은 $\mathfrak{t}$의 모든 원소와 교환하는 원소에 관한 말입니다.
:::

:::check[$L = \{0_L\}$이면 (1)과 (2)는 무엇을 말하는가?]
$\mathfrak{t} = \{0_L\}$이고 $C_L(\mathfrak{t}) = \{0_L\}$이므로 (1)은 맞습니다. $\mathfrak{t}$의 원소가 $0_L$뿐이므로 (2)도 맞습니다. 거꾸로 $L \ne \{0_L\}$이면 $\mathfrak{t} \ne \{0_L\}$입니다. $\mathfrak{t} = \{0_L\}$이라면 (1)에 의해 $L = C_L(\mathfrak{t}) = \{0_L\}$이기 때문입니다.
:::
