---
title: slₙ(ℂ)의 근계
title_en: The Root System of slₙ(ℂ)
aliases: [특수선형 리 대수의 근계, A형 리 대수, 대각합이 0인 행렬의 리 대수의 근, slₙ의 카르탕 부분대수, root system of sl_n, special linear Lie algebra type A]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: n 이 2 이상일 때 대각합이 0 인 n×n 복소행렬의 리 대수에서 대각행렬 전체는 극대 토랄 부분대수이고, 근은 두 대각성분의 차 n(n−1)개이다. 근계는 A 계열의 계수 n−1 인 근계와 동형이고, 이 리 대수는 단순이다.
requires: [lie-algebra, representation-of-a-lie-algebra, simple-lie-algebra, irreducible-linear-lie-algebra, toral-subalgebra, root-space-decomposition, sl2-triple-of-a-root, root-spaces-are-one-dimensional, root-system, base-of-a-root-system, irreducible-root-system, cartan-matrix-of-a-root-system, classical-root-systems, root-system-of-a-semisimple-lie-algebra, simplicity-and-irreducible-root-systems]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Example 19.14, p.96–97, 21절 Root systems, 21.1 Abstract root systems, Example 21.4 의 1, p.105, 16절, 16.2 Invariant inner products, Example 16.15, p.84"
    checked: original
    note: "Example 19.14 가 (1)과 (2)이고 Example 21.4 가 형의 이름이다. 출처는 근을 대각합이 0 인 공간의 범함수 e_i − e_j 로 적고 이 항목은 범함수를 ε_i 로, 실벡터를 e_i 로 구별해 적는다. Example 16.15 는 sl_n 이 단순이라는 (5)를 증명 없이 적고, gl_n 이 가약이라는 것도 적는다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.2 Lie algebras of Cartan–Killing type, Example 2.2.12, p.58–59, 2.3 The Weyl group, Example 2.3.8, p.67–68, 2.4 Semisimplicity, Remark 2.4.14, p.78"
    checked: original
    note: "Example 2.2.12 가 (1), (2)와, 단순근에 대한 (3), 카르탕 행렬을 적는다. 예 '$n = 4$일 때의 카르탕 행렬' 은 그 한 경우이다. Example 2.3.8 은 n = 3 일 때 카르탕 행렬에서 근을 구한다. Remark 2.4.14 는 (5)이다. 출처는 카르탕 행렬의 그래프가 연결되어 있다는 것으로 단순임을 보인다. 이 항목은 앞에서 분류한 근계와의 동형사상을 적어 형과 단순성을 함께 얻는다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 2. Weights and Roots, 식 (6.3), p.104; 7. Complex Semisimple Lie Algebras, 첫머리, p.115, Definition 6.26 뒤의 문단, p.116"
    checked: original
    note: "대각합이 0 인 대각행렬 전체가 sl(n; C) 의 카르탕 부분대수이고 그 차원이 n − 1 이라는 것과, sl(n; C) 가 단순이라는 것을 증명 없이 적는다. 식 (6.3)은 n = 3 일 때의 여섯 근이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathfrak{sl}_n(\mathbb{C})$는 [[lie-algebra|리 대수]]의 (6)의 것이다. 극대 토랄 부분대수는 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], 근과 근 공간은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$와 $\mathfrak{sl}_2$-삼중은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], $\mathfrak{t}$에 관한 근계와 $E = \operatorname{span}_{\mathbb{R}} \Phi$는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], $\Phi(\mathrm{A}_m)$과 $H_m$, 실벡터 $e_i$는 [[classical-root-systems|고전형 근계]], $n(v, \alpha)$와 근계의 동형사상은 [[root-system|근계]], 번호 붙인 밑은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 것이다.

$n \ge 2$가 정수이고 $L = \mathfrak{sl}_n(\mathbb{C})$라 하자. $L$은 반단순이다. $E_{j,k}$는 $(j, k)$ 성분이 $1$이고 나머지 성분이 $0$인 $n \times n$ 행렬이다. $L$에 드는 대각행렬 전체, 곧
$$
\begin{aligned}
\mathfrak{t} = \{&\operatorname{diag}(x_1, \dots, x_n) : \\
&x_1 + \cdots + x_n = 0\}
\end{aligned}
$$
을 생각하고, $h = \operatorname{diag}(x_1, \dots, x_n) \in \mathfrak{t}$에서 값이 $x_i$인 범함수를 $\varepsilon_i \in \mathfrak{t}^\vee$이라 하자.

1. (극대 토랄 부분대수) $\mathfrak{t}$는 $L$의 극대 토랄 부분대수이고 $\dim_{\mathbb{C}} \mathfrak{t} = n - 1$이다. $\mathfrak{t}^\vee$에서 $\varepsilon_1 + \cdots + \varepsilon_n = 0$이다.
2. (근) $\mathfrak{t}$에 관한 $L$의 근의 집합은
   $$
   \begin{aligned}
   \Phi = \{&\varepsilon_i - \varepsilon_j : \\
   &1 \le i, j \le n,\ i \ne j\}
   \end{aligned}
   $$
   이고, 순서쌍 $(i, j)$가 다르면 근도 다르다. 따라서 $|\Phi| = n(n-1)$이다. $\varepsilon_i - \varepsilon_j$의 근 공간은 $\operatorname{span}_{\mathbb{C}}(E_{i,j})$이다.
3. ($\mathfrak{sl}_2$-삼중) $\alpha = \varepsilon_i - \varepsilon_j$($i \ne j$)이면 $h_\alpha = E_{i,i} - E_{j,j}$이고, $E_{i,j},\ E_{i,i} - E_{j,j},\ E_{j,i}$는 $\alpha$의 $\mathfrak{sl}_2$-삼중이다.
4. (근계의 형) $x = (x_1, \dots, x_n) \in H_{n-1} \subseteq \mathbb{R}^n$을 $x_1\varepsilon_1 + \cdots + x_n\varepsilon_n$으로 보내는 함수는 $\Phi(\mathrm{A}_{n-1})$에서 $\Phi$로의 근계의 동형사상이고, $e_i - e_j$를 $\varepsilon_i - \varepsilon_j$로 보낸다. 따라서 $\Phi$는 $\mathrm{A}_{n-1}$형이고, $\alpha_i = \varepsilon_i - \varepsilon_{i+1}$($1 \le i \le n - 1$)로 두면 $\alpha_1, \dots, \alpha_{n-1}$은 $\Phi$의 번호 붙인 밑이다.
5. (단순) $\mathfrak{sl}_n(\mathbb{C})$는 단순 리 대수이다.

$n = 1$이면 $\mathfrak{sl}_1(\mathbb{C}) = \{O\}$는 반단순이지만 단순이 아니고, 그 근계는 공집합이다.
:::

:::english
$\mathfrak{sl}_n(\mathbb{C})$ is the Lie algebra of complex $n \times n$ matrices of trace $0$. Maximal toral subalgebras, roots, root spaces, $h_\alpha$, $\mathfrak{sl}_2$-triples and the root system with respect to $\mathfrak{t}$ in $E = \operatorname{span}_{\mathbb{R}} \Phi$ are those of a semisimple Lie algebra. $\Phi(\mathrm{A}_m)$, $H_m$ and the real vectors $e_i$ are those of the classical root systems, and ordered bases are as defined for root systems.

Let $n \ge 2$ be an integer and let $L = \mathfrak{sl}_n(\mathbb{C})$. Then $L$ is semisimple. Let $E_{j,k}$ be the $n \times n$ matrix whose $(j, k)$ entry is $1$ and whose other entries are $0$. Consider the set of all diagonal matrices in $L$,
$$
\begin{aligned}
\mathfrak{t} = \{&\operatorname{diag}(x_1, \dots, x_n) : \\
&x_1 + \cdots + x_n = 0\},
\end{aligned}
$$
and let $\varepsilon_i \in \mathfrak{t}^\vee$ be the functional whose value at $h = \operatorname{diag}(x_1, \dots, x_n) \in \mathfrak{t}$ is $x_i$.

1. (Maximal toral subalgebra) $\mathfrak{t}$ is a maximal toral subalgebra of $L$ and $\dim_{\mathbb{C}} \mathfrak{t} = n - 1$. In $\mathfrak{t}^\vee$ we have $\varepsilon_1 + \cdots + \varepsilon_n = 0$.
2. (Roots) The set of roots of $L$ with respect to $\mathfrak{t}$ is
   $$
   \begin{aligned}
   \Phi = \{&\varepsilon_i - \varepsilon_j : \\
   &1 \le i, j \le n,\ i \ne j\},
   \end{aligned}
   $$
   and different ordered pairs $(i, j)$ give different roots. Hence $|\Phi| = n(n-1)$. The root space of $\varepsilon_i - \varepsilon_j$ is $\operatorname{span}_{\mathbb{C}}(E_{i,j})$.
3. ($\mathfrak{sl}_2$-triples) If $\alpha = \varepsilon_i - \varepsilon_j$ with $i \ne j$, then $h_\alpha = E_{i,i} - E_{j,j}$, and $E_{i,j},\ E_{i,i} - E_{j,j},\ E_{j,i}$ is an $\mathfrak{sl}_2$-triple of $\alpha$.
4. (Type of the root system) The function sending $x = (x_1, \dots, x_n) \in H_{n-1} \subseteq \mathbb{R}^n$ to $x_1\varepsilon_1 + \cdots + x_n\varepsilon_n$ is an isomorphism of root systems from $\Phi(\mathrm{A}_{n-1})$ to $\Phi$, and it sends $e_i - e_j$ to $\varepsilon_i - \varepsilon_j$. Hence $\Phi$ is of type $\mathrm{A}_{n-1}$, and with $\alpha_i = \varepsilon_i - \varepsilon_{i+1}$ ($1 \le i \le n - 1$) the sequence $\alpha_1, \dots, \alpha_{n-1}$ is an ordered base of $\Phi$.
5. (Simplicity) $\mathfrak{sl}_n(\mathbb{C})$ is a simple Lie algebra.

If $n = 1$, then $\mathfrak{sl}_1(\mathbb{C}) = \{O\}$ is semisimple but not simple, and its root system is empty.
:::

## 직관

대각행렬 $h = \operatorname{diag}(x_1, \dots, x_n)$를 $E_{i,j}$의 왼쪽에 곱하면 $x_i$배가 되고 오른쪽에 곱하면 $x_j$배가 됩니다. 그래서 $[h, E_{i,j}] = (x_i - x_j)E_{i,j}$입니다. 행렬의 자리 하나하나가 이미 동시 고유벡터이고, 고윳값은 두 대각성분의 차입니다. 대각선 밖의 자리마다 근이 하나씩 있는 셈입니다.

근의 덧셈은 자리의 이어 붙이기입니다. $(\varepsilon_i - \varepsilon_j) + (\varepsilon_j - \varepsilon_k) = \varepsilon_i - \varepsilon_k$는 $E_{i,j}E_{j,k} = E_{i,k}$를 옮겨 적은 것입니다. 단순근 $\varepsilon_i - \varepsilon_{i+1}$은 대각선 바로 위의 자리이고, 그 위의 나머지 자리는 이웃한 단순근을 이어 붙여 얻습니다.

$\varepsilon_i$ 하나하나는 근이 아니고 서로 독립도 아닙니다. 합이 $0$이라는 관계가 있기 때문입니다. $\mathrm{A}_{n-1}$형 근계를 $\mathbb{R}^n$이 아니라 좌표의 합이 $0$인 부분공간에 놓은 것과 같은 까닭입니다.

## 증명

:::idea
행렬단위의 괄호를 계산해 앞 항목의 판정에 넣으면 극대 토랄 부분대수와 근이 한꺼번에 나온다. 근계의 형은 정수 $\beta(h_\alpha)$를 $\mathbb{R}^n$의 내적과 견주어 안다. 기약인 근계의 리 대수는 단순이다.
:::

:::hint
$[E_{i,j}, E_{j,i}] = E_{i,i} - E_{j,j}$이다. $\varepsilon_i - \varepsilon_j$는 여기서 어떤 값을 갖는가?
:::

:::hint
$(\varepsilon_k - \varepsilon_l)(E_{i,i} - E_{j,j})$를 $k$, $l$이 $i$, $j$와 같은지에 따라 셈하고, $\mathbb{R}^n$의 $\langle e_k - e_l, e_i - e_j \rangle$와 견주어 보라.
:::

:::proof
$L$이 반단순이라는 것은 [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (5)이다. $i \ne j$이면 $\operatorname{tr} E_{i,j} = 0$이므로 $E_{i,j} \in L$이다.

**1과 2의 증명.** 두 대각행렬은 교환하므로 $\mathfrak{t}$는 가환인 부분 리 대수이다. $h = \operatorname{diag}(x_1, \dots, x_n) \in \mathfrak{t}$이고 $i \ne j$이면
$$
\begin{aligned}
[h, E_{i,j}] &= hE_{i,j} - E_{i,j}h \\
&= (x_i - x_j)E_{i,j} \\
&= (\varepsilon_i - \varepsilon_j)(h)\, E_{i,j}
\end{aligned}
$$
이다. $E_{i,i} - E_{j,j} \in \mathfrak{t}$에서 $\varepsilon_i - \varepsilon_j$의 값은 $1 - (-1) = 2$이므로 $\varepsilon_i - \varepsilon_j \ne 0$이다. $L$의 원소는 대각선 밖의 성분과 대각성분으로 나누어 쓸 수 있고, 대각성분만 남긴 행렬은 대각합이 $0$이므로 $\mathfrak{t}$에 든다. 곧 $L$은 $\mathfrak{t}$와 $E_{i,j}$($i \ne j$)로 생성된다. 따라서 [[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]]의 (2)에 의해 $\mathfrak{t}$는 극대 토랄 부분대수이고 근의 집합은 $\{\varepsilon_i - \varepsilon_j : i \ne j\}$이다.

$\mathfrak{t}$의 원소의 대각합은 $0$이므로 $\varepsilon_1 + \cdots + \varepsilon_n = 0$이다. $E_{i,i} - E_{n,n}$($1 \le i \le n - 1$)은 $\mathfrak{t}$의 기저이다. $x_n = -(x_1 + \cdots + x_{n-1})$이므로 $h = \sum_{i=1}^{n-1} x_i(E_{i,i} - E_{n,n})$이고, 이런 표시의 계수는 $h$의 처음 $n - 1$개의 대각성분으로 정해지기 때문이다. 따라서 $\dim_{\mathbb{C}} \mathfrak{t} = n - 1$이다.

$\varepsilon_i - \varepsilon_j = \varepsilon_k - \varepsilon_l$이고 $i \ne j$, $k \ne l$이라 하자. $E_{i,i} - E_{j,j}$에서 왼쪽의 값은 $2$이다. 오른쪽의 값은 $\varepsilon_k$의 값에서 $\varepsilon_l$의 값을 뺀 것이고, 두 값은 $1$, $-1$, $0$ 가운데 하나이므로 $2$가 되려면 $\varepsilon_k$의 값이 $1$, $\varepsilon_l$의 값이 $-1$이어야 한다. 곧 $k = i$, $l = j$이다. 따라서 근은 모두 $n(n-1)$개이다. $E_{i,j}$는 $\varepsilon_i - \varepsilon_j$의 근 공간의 $0$이 아닌 원소이고 근 공간은 $1$차원이므로([[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (1)) 근 공간은 $\operatorname{span}_{\mathbb{C}}(E_{i,j})$이다.

**3의 증명.** $\alpha = \varepsilon_i - \varepsilon_j$라 하자. $E_{i,j} \in L_\alpha$, $E_{j,i} \in L_{-\alpha}$이고
$$
\begin{aligned}
[E_{i,j}, E_{j,i}] &= E_{i,j}E_{j,i} - E_{j,i}E_{i,j} \\
&= E_{i,i} - E_{j,j}
\end{aligned}
$$
이다. $\alpha(E_{i,i} - E_{j,j}) = 2$이므로 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (iii)에 의해 $h_\alpha = E_{i,i} - E_{j,j}$이고, 정의에 의해 $E_{i,j}, h_\alpha, E_{j,i}$는 $\alpha$의 $\mathfrak{sl}_2$-삼중이다.

**4의 증명.** 진술의 함수를 $\Theta$라 하자. $\Theta$는 $H_{n-1}$에서 $\mathbb{R}$ 위로 본 $\mathfrak{t}^\vee$로의 $\mathbb{R}$-선형사상이고 $\Theta(e_i - e_j) = \varepsilon_i - \varepsilon_j$이다. $e_i - e_j$들은 $H_{n-1}$을 생성하므로(고전형 근계의 (1)) $\Theta$의 상은 $\varepsilon_i - \varepsilon_j$들이 실수 위에서 생성하는 공간 $E$이다. $x \in H_{n-1}$이고 $\Theta(x) = 0$이면, $E_{i,i} - E_{j,j}$에서의 값을 보아 모든 $i$, $j$에서 $x_i = x_j$이다. $x_1 + \cdots + x_n = 0$이므로 $x = 0$이다. 따라서 $\Theta : H_{n-1} \to E$는 벡터공간의 동형사상이고, $\Phi(\mathrm{A}_{n-1})$의 상은 $\Phi$이다.

$\alpha = \varepsilon_i - \varepsilon_j$, $\beta = \varepsilon_k - \varepsilon_l$이라 하자. 반단순 리 대수의 근계의 (4)와 (3)에 의해
$$
\begin{aligned}
n(\beta, \alpha) &= \beta(E_{i,i} - E_{j,j}) \\
&= \varepsilon_k(E_{i,i} - E_{j,j}) \\
&\quad - \varepsilon_l(E_{i,i} - E_{j,j})
\end{aligned}
$$
이다. $\varepsilon_k(E_{i,i} - E_{j,j})$는 $k = i$이면 $1$, $k = j$이면 $-1$, 그 밖에는 $0$이고, 이것은 표준내적의 값 $\langle e_k, e_i - e_j \rangle$이다. 따라서 $n(\beta, \alpha) = \langle e_k - e_l, e_i - e_j \rangle$이다. $\langle e_i - e_j, e_i - e_j \rangle = 2$이므로 오른쪽은 $n(e_k - e_l, e_i - e_j)$이다. 곧 $\Theta$는 근계의 동형사상이다.

[[classical-root-systems|고전형 근계]]의 (3)에 의해 $\Phi(\mathrm{A}_{n-1})$은 $\mathrm{A}_{n-1}$형이고, 형은 동형인 근계에서 같으므로 $\Phi$도 그렇다. 그 항목의 (1)의 번호 붙인 밑 $e_i - e_{i+1}$을 $\Theta$로 옮긴 $\alpha_1, \dots, \alpha_{n-1}$은 $\Phi$의 번호 붙인 밑이다([[base-of-a-root-system|근계의 밑]]의 (5)).

**5의 증명.** $\Phi(\mathrm{A}_{n-1})$은 기약이고(고전형 근계의 (3)) $\Phi$는 그것과 동형이므로 기약이다([[irreducible-root-system|기약 근계와 가장 높은 근]]의 (6)). 근 벡터로 근계 읽기와 단순성의 판정의 (4)에 의해 $L$은 단순이다.

$n = 1$이면 $\mathfrak{sl}_1(\mathbb{C}) = \{O\}$이다. $\{O\}$는 가환이므로 단순이 아니고([[simple-lie-algebra|단순 리 대수]]), 극대 토랄 부분대수는 $\{O\}$이며 근은 없다.
:::

## 예시와 반례

:::example[$n = 2$일 때]
$\mathfrak{t} = \operatorname{span}_{\mathbb{C}}(H)$이고 $\varepsilon_2 = -\varepsilon_1$입니다. 근은 $\alpha = \varepsilon_1 - \varepsilon_2 = 2\varepsilon_1$과 $-\alpha$ 둘뿐이고 $\alpha(H) = 2$입니다. $h_\alpha = E_{1,1} - E_{2,2} = H$이고, (3)의 $\mathfrak{sl}_2$-삼중은 $X, H, Y$입니다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)). 근계는 $\mathrm{A}_1$형입니다.
:::

:::example[$n = 4$일 때의 카르탕 행렬]
단순근은 $\alpha_1 = \varepsilon_1 - \varepsilon_2$, $\alpha_2 = \varepsilon_2 - \varepsilon_3$, $\alpha_3 = \varepsilon_3 - \varepsilon_4$이고 $h_{\alpha_1} = \operatorname{diag}(1, -1, 0, 0)$, $h_{\alpha_2} = \operatorname{diag}(0, 1, -1, 0)$, $h_{\alpha_3} = \operatorname{diag}(0, 0, 1, -1)$입니다. 카르탕 행렬의 $(i, j)$ 성분 $\alpha_j(h_{\alpha_i})$를 적으면
$$
\begin{pmatrix}
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 2
\end{pmatrix}
$$
입니다. 근은 $12$개이고 차원은 $3 + 12 = 15 = 4^2 - 1$입니다. $\varepsilon_1 - \varepsilon_4 = \alpha_1 + \alpha_2 + \alpha_3$은 행렬의 오른쪽 위 구석 $E_{1,4}$의 근입니다.
:::

:::counterexample[$\varepsilon_1, \dots, \varepsilon_n$은 $\mathfrak{t}^\vee$의 기저가 아니다]
$\varepsilon_1 + \cdots + \varepsilon_n = 0$이므로 이 열은 일차종속입니다. $n = 3$이면 $\varepsilon_1 - \varepsilon_2$와 $2\varepsilon_1 + \varepsilon_3$은 겉모습이 다르지만 같은 범함수입니다. 두 식의 차가 $\varepsilon_1 + \varepsilon_2 + \varepsilon_3$이기 때문입니다. 근이 서로 다르다는 것을 계수만 보고 말할 수 없으므로 (2)에서 따로 확인했습니다.
:::

:::counterexample[$\mathfrak{gl}_n(\mathbb{C})$는 단순이 아니다]
$\mathfrak{gl}_n(\mathbb{C})$에서도 대각행렬과 $E_{i,j}$의 괄호는 같은 식으로 나옵니다. 그러나 $\operatorname{span}_{\mathbb{C}}(I_n)$은 가환인 아이디얼이고 $\{O\}$이 아니므로 $\mathfrak{gl}_n(\mathbb{C})$는 반단순도 단순도 아닙니다. $I_n$은 $O$가 아닌데도 모든 $\varepsilon_i - \varepsilon_j$의 값이 $0$입니다.
:::

## 확인 질문

:::check[$\mathfrak{sl}_3(\mathbb{C})$에서 $\alpha = \varepsilon_1 - \varepsilon_3$이고 $\beta = \varepsilon_2 - \varepsilon_3$이면 $\beta(h_\alpha)$는 얼마인가?]
$h_\alpha = E_{1,1} - E_{3,3} = \operatorname{diag}(1, 0, -1)$이므로 $\beta(h_\alpha) = 0 - (-1) = 1$입니다. $\mathbb{R}^3$에서 $\langle e_2 - e_3, e_1 - e_3 \rangle = 1$인 것과 맞습니다.
:::

:::check[$\mathfrak{sl}_5(\mathbb{C})$의 근계의 형과 계수, 근의 개수는 무엇인가?]
$\mathrm{A}_4$형이고 계수는 $4$이며 근은 $5 \cdot 4 = 20$개입니다. 첨자는 행렬의 크기보다 하나 작습니다. 차원은 $4 + 20 = 24 = 5^2 - 1$입니다.
:::
