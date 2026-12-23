---
title: 슈페히트 표현의 예
title_en: Examples of Specht representations
aliases: [자명한 표현과 부호 표현의 분할, S₄ 의 슈페히트 표현, S^(n), S^(1^n), "S^(n-1,1)", Specht modules for S₃ and S₄]
kind: theorem
field: group-theory
msc: ["20C30", "20C15"]
level: undergrad
summary: 행이 하나인 분할은 자명한 표현, 열이 하나인 분할은 부호 표현을 준다. 분할 (n−1, 1) 은 좌표의 합이 0 인 벡터 위에 자리를 바꾸어 작용하는 표현을 준다. 원소가 셋과 넷인 집합의 대칭군에서 분할마다 지표표의 어느 줄인지 정한다.
requires: [finite-set, integer-partition, symmetric-group, sign-of-a-permutation, cycle-permutation, stabilizer-and-fixed-points, young-permutation-representation, column-sign-operator, internal-direct-sum-of-submodules, specht-representation, irreducible-representations-of-symmetric-group, permutation-representation, permutation-representation-splits, representation-examples, representation-of-a-group, subrepresentation, intertwining-map, irreducible-representation, character-of-a-representation, linear-characters, irreducible-characters, character-table-of-s3, character-table-of-s4, span-and-independence-over-a-field, function-space-on-a-finite-set, complex-field]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.4.1. Definition and examples, Example 5.4.2 (pp.287–288), Example 5.4.3 (p.288), Example 5.4.4 (pp.289–290); 5.4.3. More examples, Example 5.4.7 (pp.293–294), Exercise 5.4.1 (p.294)"
    checked: original
    note: "(1)은 Example 5.4.3, (2)는 Example 5.4.4, (3)의 동형은 Example 5.4.2 의 끝에 있다. Example 5.4.7 은 S^{(2,2)} 가 2 차원이고 e_{12\\\\34} 와 e_{13\\\\24} 가 기저라고 적는다. '$S^{(2, 2)}$의 기저와 행렬'의 기저는 그것과 같다. Exercise 5.4.1 은 그 표현이 기약일 체의 표수를 묻는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn, Example 4.37 (pp.58–59); 3.8 Character tables, examples, Example 3.15 (p.41)"
    checked: original
    note: "Example 4.37 은 (1), (2)와, n = 3, 4 에서 분할마다 어느 기약 표현인지를 증명 없이 적는다. 거기의 C₃₋ 와 C₃₊ 는 Example 3.15 의 표에서 호환에서의 값이 1 과 −1 인 3차원 표현이므로 (5)의 χ, sgnχ 와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $n$의 분할은 [[integer-partition|수의 분할과 합성열]], 표현 $M^\alpha$와 기저 $e_f$, 단어 $w_x$는 [[young-permutation-representation|영 부분군과 순열 표현]], $S^\lambda$, 그 지표 $\chi^\lambda$, 폴리타블로이드 $\mathbf{e}_t$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. $S_n$은 [[symmetric-group|대칭군]], 고정점 전체 $X^\sigma$는 [[stabilizer-and-fixed-points|안정자와 고정점]], $S_n$의 $\mathbb{C}^n$ 위의 순열 표현은 [[permutation-representation|순열 표현과 정칙 표현]]의 (6), 자명한 표현과 부호 표현은 [[representation-examples|표현의 예]], 지표와 $u_G$는 [[character-of-a-representation|표현의 지표]], 지표로 본 $\operatorname{sgn}$은 [[linear-characters|1차원 지표]]의 (6)의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

1. (행이 하나) $S^{(n)} = M^{(n)}$은 $1$차원 자명한 표현이고 $\chi^{(n)} = u_{S_n}$이다.
2. (열이 하나) $S^{(1^n)}$은 부호 표현과 동형이고 $\chi^{(1^n)} = \operatorname{sgn}$이다.
3. (칸 하나가 둘째 행에 있을 때) $n \ge 2$이고 $X = \{1, \dots, n\}$이라 하자. $e_x$를 $e_{w_x}$로 보내는 표현의 동형사상 $\mathbb{C}^n \to M^{(n-1, 1)}$은
   $$
   \{z \in \mathbb{C}^n : z_1 + \cdots + z_n = 0\}
   $$
   을 $S^{(n-1, 1)}$ 위로 보낸다. 따라서 이 불변 부분공간 위의 부분표현은 $S^{(n-1, 1)}$과 동형이고 기약 표현이다. $\dim_{\mathbb{C}} S^{(n-1, 1)} = n - 1$이고, 모든 $\sigma \in S_n$에서 $\chi^{(n-1, 1)}(\sigma) = |X^\sigma| - 1$이다.
4. ($n = 3$) [[character-table-of-s3|S₃ 의 지표표]]의 기호로
   $$
   \begin{gathered}
   \chi^{(3)} = u_{S_3}, \quad \chi^{(2, 1)} = \chi, \\
   \chi^{(1^3)} = \operatorname{sgn}
   \end{gathered}
   $$
   이다.
5. ($n = 4$) [[character-table-of-s4|S₄ 의 지표표]]의 기호로
   $$
   \begin{gathered}
   \chi^{(4)} = u_{S_4}, \quad \chi^{(3, 1)} = \chi, \\
   \chi^{(2, 2)} = \xi, \\
   \chi^{(2, 1, 1)} = \operatorname{sgn}\chi, \quad \chi^{(1^4)} = \operatorname{sgn}
   \end{gathered}
   $$
   이다. $S^{(4)}$, $S^{(3, 1)}$, $S^{(2, 2)}$, $S^{(2, 1, 1)}$, $S^{(1^4)}$의 차원은 차례로 $1$, $3$, $2$, $3$, $1$이다. $M^{(2, 2)}$의 지표는 $\chi^{(4)} + \chi^{(3, 1)} + \chi^{(2, 2)}$이다.
:::

:::english
Let $n$ be a natural number. Partitions of $n$ are as in their entry; the representation $M^\alpha$ with basis $e_f$ and the words $w_x$ are as in the entry on Young subgroups; $S^\lambda$, its character $\chi^\lambda$ and the polytabloid $\mathbf{e}_t$ are as in the entry on Specht representations. $S_n$ is the symmetric group; the set of fixed points $X^\sigma$, the permutation representation of $S_n$ on $\mathbb{C}^n$, the trivial and sign representations, characters and $u_G$, and $\operatorname{sgn}$ regarded as a character are as in their entries. Real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

1. (One row) $S^{(n)} = M^{(n)}$ is the trivial representation of dimension $1$, and $\chi^{(n)} = u_{S_n}$.
2. (One column) $S^{(1^n)}$ is isomorphic to the sign representation, and $\chi^{(1^n)} = \operatorname{sgn}$.
3. (One cell in the second row) Let $n \ge 2$ and $X = \{1, \dots, n\}$. The isomorphism of representations $\mathbb{C}^n \to M^{(n-1, 1)}$ sending $e_x$ to $e_{w_x}$ maps
   $$
   \{z \in \mathbb{C}^n : z_1 + \cdots + z_n = 0\}
   $$
   onto $S^{(n-1, 1)}$. Hence the subrepresentation on this invariant subspace is isomorphic to $S^{(n-1, 1)}$ and is irreducible. We have $\dim_{\mathbb{C}} S^{(n-1, 1)} = n - 1$, and $\chi^{(n-1, 1)}(\sigma) = |X^\sigma| - 1$ for every $\sigma \in S_n$.
4. ($n = 3$) In the notation of the character table of $S_3$,
   $$
   \begin{gathered}
   \chi^{(3)} = u_{S_3}, \quad \chi^{(2, 1)} = \chi, \\
   \chi^{(1^3)} = \operatorname{sgn}.
   \end{gathered}
   $$
5. ($n = 4$) In the notation of the character table of $S_4$,
   $$
   \begin{gathered}
   \chi^{(4)} = u_{S_4}, \quad \chi^{(3, 1)} = \chi, \\
   \chi^{(2, 2)} = \xi, \\
   \chi^{(2, 1, 1)} = \operatorname{sgn}\chi, \quad \chi^{(1^4)} = \operatorname{sgn}.
   \end{gathered}
   $$
   The dimensions of $S^{(4)}$, $S^{(3, 1)}$, $S^{(2, 2)}$, $S^{(2, 1, 1)}$, $S^{(1^4)}$ are $1$, $3$, $2$, $3$, $1$ in this order. The character of $M^{(2, 2)}$ is $\chi^{(4)} + \chi^{(3, 1)} + \chi^{(2, 2)}$.
:::

## 직관

행이 하나이면 열마다 칸이 하나뿐이어서 부호가 끼어들 자리가 없고, 열이 하나이면 모든 치환이 부호를 붙입니다. 그래서 $(n)$은 자명한 표현, $(1^n)$은 부호 표현입니다. 다른 분할은 그 사이에 있습니다.

$(n-1, 1)$에서 단어는 글자 $2$가 어느 자리에 있는지만 말해 줍니다. 그 자리를 $x$라 하면 $M^{(n-1, 1)}$은 좌표 $n$개를 자리바꿈하는 $\mathbb{C}^n$과 같은 표현입니다. 폴리타블로이드는 $2$가 놓인 자리를 첫째 열의 두 글자 사이에서 바꾸어 뺀 것이므로 $e_y - e_x$ 꼴입니다. 이런 벡터들은 좌표의 합이 $0$인 벡터를 모두 만듭니다.

$n = 4$에서는 두 분할 $(2, 2)$와 $(2, 1, 1)$이 남고 지표표에도 두 줄이 남습니다. $M^{(2, 2)}$의 지표를 세어 보면 어느 쪽이 $(2, 2)$인지 정해집니다.

## 증명

:::idea
(1)–(3)은 폴리타블로이드를 직접 적는다. (4)와 (5)는 (1)–(3)으로 정해지는 줄을 빼고, 남은 두 줄은 $M^{(2, 2)}$의 지표를 단어를 세어 구한 뒤 어떤 분할이 나올 수 있는지로 가른다.
:::

:::hint
$\lambda = (n-1, 1)$인 타블로 $t$의 첫째 열에 위에서부터 $x$, $y$가 있으면 $\operatorname{row}_t = w_y$이다. $\varkappa_t$를 적용하면 무엇이 되는가?
:::

:::hint
$S_4$의 켤레류 다섯에서 $f \circ \sigma = f$인 단어 $f \in X_{(2, 2)}$를 센다. 얻은 지표를 지표표의 줄들의 합으로 써 본다.
:::

:::proof
**(1)의 증명.** 영 부분군과 순열 표현의 (7)에 의해 $M^{(n)}$은 $1$차원 자명한 표현이다. $S^{(n)}$은 $\{0\}$이 아닌 부분공간이므로 $S^{(n)} = M^{(n)}$이고, 그 지표는 $u_{S_n}$이다.

**(2)의 증명.** $t$가 모양이 $(1^n)$인 타블로이면 열이 하나이므로 $C_t = S_n$이다. 폴리타블로이드와 슈페히트 표현의 (2), (3)에 의해 모든 $\sigma \in S_n$에서 $\sigma$는 $\mathbf{e}_t$를 $\mathbf{e}_{\sigma \circ t} = \operatorname{sgn}(\sigma)\mathbf{e}_t$로 보낸다. 모양이 $(1^n)$인 타블로는 모두 $\sigma \circ t$ 꼴이므로 $S^{(1^n)}$은 $\mathbf{e}_t$로 생성되는 $1$차원 공간이고, $\sigma$는 그 위에 $\operatorname{sgn}(\sigma)$배로 작용한다. 1차원 지표의 (2)에 의해 이 표현은 부호 표현과 동형이고 지표는 $\operatorname{sgn}$이다.

**(3)의 증명.** 영 부분군과 순열 표현의 (3)과 (7)의 (iii)에 의해 $e_x$를 $e_{w_x}$로 보내는 선형사상 $R : \mathbb{C}^n \to M^{(n-1, 1)}$은 표현의 동형사상이다. $t$가 모양이 $(n-1, 1)$인 타블로이고 $x = t(1, 1)$, $y = t(2, 1)$이라 하자. 둘째 행의 글자는 $y$ 하나이므로 $\operatorname{row}_t = w_y$이다. 첫째 열의 글자는 $x$, $y$이고 나머지 열에는 칸이 하나씩이므로 $C_t = \{e, (x\ y)\}$이다([[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]]의 정의). 따라서
$$
\mathbf{e}_t = e_{w_y} - e_{w_x} = R(e_y - e_x)
$$
이다. 서로 다른 모든 $x, y \in X$에 대하여 이런 $t$가 있으므로, $S^{(n-1, 1)}$은 $R(e_y - e_x)$($x \ne y$)들이 생성하는 부분공간이다. $Z = \{z \in \mathbb{C}^n : z_1 + \cdots + z_n = 0\}$이라 하자. $e_y - e_x \in Z$이고, $z \in Z$이면 $z_1 = -(z_2 + \cdots + z_n)$이므로 $z = \sum_{y=2}^{n} z_y (e_y - e_1)$이다. 따라서 $Z$는 $e_y - e_x$들이 생성하는 부분공간이고 $R$은 $Z$를 $S^{(n-1, 1)}$ 위로 보낸다. $R$이 동형사상이므로 $Z$ 위의 부분표현은 $S^{(n-1, 1)}$과 동형이고, [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1)에 의해 기약 표현이다. [[permutation-representation-splits|순열 표현의 분해]]의 (3)과 (5)의 (iii)에 의해 $\dim_{\mathbb{C}} Z = n - 1$이고, $\mathbb{C}^n$은 $1$차원 자명한 부분표현과 $Z$의 [[internal-direct-sum-of-submodules|내부 직합]]이다. 순열 표현과 정칙 표현의 (2)에 의해 $\mathbb{C}^n$의 지표의 $\sigma$에서의 값은 $|X^\sigma|$이고, 내부 직합의 지표는 두 조각의 지표의 합이므로([[character-of-a-representation|표현의 지표]]의 (4)) $Z$의 지표의 값은 $|X^\sigma| - 1$이다.

**(4)의 증명.** 처음과 끝의 등식은 (1), (2)이고, $\chi(\sigma) = |X^\sigma| - 1$이므로 가운데 등식은 (3)이다.

**(5)의 증명.** 같은 까닭으로 $\chi^{(4)} = u_{S_4}$, $\chi^{(1^4)} = \operatorname{sgn}$, $\chi^{(3, 1)} = \chi$이다. $M^{(2, 2)}$의 지표를 $\psi$라 하자. 영 부분군과 순열 표현의 (8)에 의해 $\psi(\sigma)$는 $\sigma$의 궤도마다 상수인 단어 $f \in X_{(2, 2)}$의 개수이다. $\sigma = e$이면 모든 단어이므로 $6$이다. $\sigma = (1\ 2)$이면 $f(1) = f(2)$이고 나머지 둘은 다른 글자여야 하므로 $1122$, $2211$의 $2$개이다. $\sigma = (1\ 2)(3\ 4)$일 때도 같은 $2$개이다. $\sigma = (1\ 2\ 3)$이나 $(1\ 2\ 3\ 4)$이면 같은 글자가 셋 이상 있어야 하므로 $0$개이다. S₄ 의 지표표의 (3)의 값과 견주면 다섯 켤레류에서 차례로
$$
\begin{aligned}
u_{S_4} + \chi + \xi : \ &1 + 3 + 2 = 6, \\
&1 + 1 + 0 = 2, \\
&1 - 1 + 2 = 2, \\
&1 + 0 - 1 = 0, \\
&1 - 1 + 0 = 0
\end{aligned}
$$
이므로 $\psi = u_{S_4} + \chi + \xi$이다. 다섯 기약 지표 $u_{S_4}, \operatorname{sgn}, \chi, \operatorname{sgn}\chi, \xi$는 서로 다르다. 대칭군의 기약 표현의 분류의 (5)에 의해 $\chi^{(2, 2)}$와 $\chi^{(2, 1, 1)}$은 아직 쓰지 않은 $\operatorname{sgn}\chi$와 $\xi$를 하나씩 나누어 갖는다. 같은 항목의 (6)에 의해 $\chi^{(2, 2)}$는 $\psi$의 전개에 계수 $1$로 나오는데, $\operatorname{sgn}\chi$는 $\psi$의 전개에 나오지 않는다. 따라서 $\chi^{(2, 2)} = \xi$이고 $\chi^{(2, 1, 1)} = \operatorname{sgn}\chi$이다. 차원은 $e$에서의 값이다.
:::

## 예시와 반례

:::example[$S^{(2, 2)}$의 기저와 행렬]
$$
t = \begin{array}{cc} 1 & 3 \\ 2 & 4 \end{array}, \quad
u = \begin{array}{cc} 1 & 2 \\ 3 & 4 \end{array}
$$
라 하면
$$
\begin{aligned}
\mathbf{e}_t &= e_{1212} - e_{2112} - e_{1221} + e_{2121}, \\
\mathbf{e}_u &= e_{1122} - e_{2112} - e_{1221} + e_{2211}
\end{aligned}
$$
입니다. $e_{1122}$는 $\mathbf{e}_u$에만, $e_{1212}$는 $\mathbf{e}_t$에만 나오므로 둘은 일차독립이고, (5)에 의해 $S^{(2, 2)}$는 $2$차원이므로 둘은 기저입니다. $(1\ 2)$는 $C_t$의 원소이므로 $\mathbf{e}_t$를 $-\mathbf{e}_t$로 보냅니다. $\mathbf{e}_u$는 $e_{1122} - e_{1212} - e_{2121} + e_{2211} = \mathbf{e}_u - \mathbf{e}_t$로 보냅니다. 이 기저에 관한 행렬은
$$
\begin{pmatrix} -1 & -1 \\ 0 & 1 \end{pmatrix}
$$
이고 대각합은 $0$입니다. 지표표에서 $\xi$의 호환에서의 값 $0$과 맞습니다.
:::

:::example[$n = 2$에서 만나는 (2)와 (3)]
$n = 2$이면 $(n-1, 1)$과 $(1^n)$은 같은 분할 $(1, 1)$입니다. (3)에 의하면 차원은 $1$이고 지표의 값은 $e$에서 $2 - 1 = 1$, $(1\ 2)$에서 $0 - 1 = -1$입니다. (2)의 $\operatorname{sgn}$과 같습니다.
:::

:::counterexample[차원이 같은 $S^{(3, 1)}$과 $S^{(2, 1, 1)}$]
둘 다 $3$차원이지만 동형이 아닙니다. 지표의 $(1\ 2)$에서의 값이 $1$과 $-1$로 다르기 때문입니다. $S_4$의 기약 표현은 차원만으로 구별되지 않습니다. 분할은 이 둘을 구별합니다.
:::

## 확인 질문

:::check[$n \ge 2$일 때 길이가 $n$인 순환치환에서 $\chi^{(n-1, 1)}$의 값은 무엇인가?]
고정점이 없으므로 $0 - 1 = -1$입니다. $n = 3$이면 S₃ 의 지표표에서 $\chi$의 $C$에서의 값 $-1$이고, $n = 4$이면 S₄ 의 지표표에서 $\chi$의 $F$에서의 값 $-1$입니다.
:::

:::check[$M^{(2, 1, 1)}$에는 $S_4$의 기약 표현이 각각 몇 번 들어 있는가?]
$X_{(2, 1, 1)}$의 단어는 $12$개입니다. $(1\ 2)$에서 변하지 않는 단어는 $f(1) = f(2) = 1$인 $1123$, $1132$의 $2$개이고, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$에서는 $0$개입니다. 지표표에서 $u_{S_4} + 2\chi + \xi + \operatorname{sgn}\chi$의 값은 차례로 $1 + 6 + 2 + 3 = 12$, $1 + 2 + 0 - 1 = 2$, $1 - 2 + 2 - 1 = 0$, $1 + 0 - 1 + 0 = 0$, $1 - 2 + 0 + 1 = 0$이므로 이것이 $M^{(2, 1, 1)}$의 지표입니다. 따라서 $S^{(4)}$, $S^{(3, 1)}$, $S^{(2, 2)}$, $S^{(2, 1, 1)}$, $S^{(1^4)}$은 차례로 $1$, $2$, $1$, $1$, $0$번 들어 있습니다. $(1^4)$은 $(2, 1, 1)$을 지배하지 않고 $S^{(2, 1, 1)}$은 정확히 한 번 나온다는 것과 맞습니다.
:::
