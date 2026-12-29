---
title: 근 벡터로 근계 읽기와 단순성의 판정
title_en: Reading off the Root System and Detecting Simplicity
aliases: [극대 토랄 부분대수의 판정, 단순 리 대수와 기약 근계, 단순 아이디얼과 기약 성분, 아이디얼의 직합의 근계, simple Lie algebras and irreducible root systems, root system of a direct sum of ideals]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: 가환인 부분 리 대수와, 거기에 0 이 아닌 범함수로 작용받는 벡터들이 반단순 리 대수를 생성하면 그 범함수들이 곧 근이다. 아이디얼의 직합에서 근계는 서로 직교하는 조각으로 나뉘고, 반단순 리 대수가 단순인 것은 정확히 그 근계가 기약일 때이다.
requires: [dimension-over-a-field, vector-space-over-a-field, matrices-and-linear-maps-over-a-field, dual-space, internal-direct-sum-of-submodules, lie-algebra, simple-lie-algebra, direct-sum-of-lie-algebras, ideals-and-centralizers-in-a-lie-algebra, radical-of-a-lie-algebra, commuting-diagonalizable-maps-over-c, jordan-chevalley-decomposition-over-c, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, decomposition-into-simple-ideals, toral-subalgebra, centralizer-of-a-maximal-toral-subalgebra, root-space-decomposition, sl2-triple-of-a-root, root-spaces-are-one-dimensional, root-system, irreducible-root-system, root-system-of-a-semisimple-lie-algebra]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.1 Weights and weight spaces, Remark 2.1.11, p.51–52, 2.2 Lie algebras of Cartan–Killing type, Exercise 2.2.20, p.62, 2.4 Semisimplicity, Remark 2.4.11, Remark 2.4.12, Theorem 2.4.13, p.77–78, Proposition 2.4.15, Proposition 2.4.16, p.79–81, Exercise 2.4.17, Remark 2.4.18, p.81"
    checked: original
    note: "Remark 2.1.11 이 대각화 가능한 행렬의 ad 와 자기 자신을 중심화하는 가환 부분대수를 다루고, (1)과 (2)의 바탕이다. Theorem 2.4.13 이 (4)의 첫 문장, Remark 2.4.18 이 (4)의 둘째 문장이다. Proposition 2.4.15 의 (b)와 Proposition 2.4.16 이 (3)의 (i), (ii)에, Exercise 2.4.17 이 (3)의 (iii)에 해당한다. 출처는 카르탕 행렬이 나누어지지 않는다는 말로 적고 이 항목은 근계가 직교하는 두 조각으로 나뉘지 않는다는 말로 적는다. 증명에서 한 조각의 근 공간이 아이디얼을 생성한다는 생각은 같다. 출처는 e_i, f_i 로 생성되는 부분대수로 따지고, 이 항목은 근 공간과 h_α 를 직접 더해 아이디얼임을 확인한다. Exercise 2.2.20 은 직접곱을 다루고, 예 '두 개의 $\\mathfrak{sl}_2(\\mathbb{C})$의 직합' 은 그 한 경우이다."
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Proposition 19.13, p.96"
    checked: original
    note: "단순 리 대수의 직합에서 카르탕 부분대수가 성분마다의 카르탕 부분대수의 직합이라는 것과 근계의 분해를 적는다. (3)의 바탕이다. 이 항목은 아이디얼이 단순이라고 가정하지 않고, 제한이 근계의 동형사상이라는 것을 h_α 가 같은 원소라는 것으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
토랄 부분대수, 극대 토랄 부분대수, 동시 고유공간은 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], 대각화 가능은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], ad-대각화 가능은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]], 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 단순은 [[simple-lie-algebra|단순 리 대수]], 아이디얼의 직합은 [[direct-sum-of-lie-algebras|리 대수의 직합]], 단순 아이디얼은 [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 것이다. 근의 집합 $\Phi$와 근 공간 $L_\alpha$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$는 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], $\mathfrak{t}$에 관한 근계와 그것이 놓인 $E = \operatorname{span}_{\mathbb{R}} \Phi$는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], 근계의 직교, 기약, 기약 성분은 [[irreducible-root-system|기약 근계와 가장 높은 근]]의 것이다. $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 쌍대공간 $T^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], 부분공간의 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 중심화 부분 리 대수 $C_L(T)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이다.

1. (행렬의 대각화와 ad) $V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $M$이 리 대수 $L(V, V)$의 부분 리 대수라 하자. $x \in M$이 $V$에서 대각화 가능이면 $x$는 $M$에서 ad-대각화 가능이다. $M$이 $\mathfrak{gl}_n(\mathbb{C})$의 부분 리 대수이고 $A \in M$에 대하여 $T_A$가 대각화 가능이면 $A$는 $M$에서 ad-대각화 가능이다. 특히 대각행렬로만 이루어진 $M$의 부분 리 대수는 $M$의 토랄 부분대수이다. $M$이 반단순이라고 가정하지 않는다.

이제 $L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 반단순이라 하자. $L = \{0_L\}$도 허락한다.

2. (근 벡터로 읽기) $T$가 $L$의 가환인 부분 리 대수이고, $N \ge 0$이며, $x_1, \dots, x_N \in L$과 $\gamma_1, \dots, \gamma_N \in T^\vee$이 다음을 만족한다고 하자.
   - 모든 $j$에서 $x_j \ne 0_L$이고 $\gamma_j \ne 0$이다.
   - 모든 $j$와 $h \in T$에서 $[h, x_j] = \gamma_j(h)x_j$이다.
   - $L = T + \operatorname{span}_{\mathbb{C}}(x_1, \dots, x_N)$이다.

   그러면 $T$는 $L$의 극대 토랄 부분대수이고, $T$에 관한 $L$의 근의 집합은 $\{\gamma_1, \dots, \gamma_N\}$이다.

(3)과 (4)에서 $\mathfrak{t}$는 $L$의 극대 토랄 부분대수이고 $\Phi$는 $\mathfrak{t}$에 관한 $L$의 근계이다.

3. (아이디얼의 직합) $L$이 아이디얼 $I_1, \dots, I_r$($r \ge 0$)의 직합이라 하자. $1 \le k \le r$에 대하여
   $$
   \begin{aligned}
   \mathfrak{t}_k &= \mathfrak{t} \cap I_k, \\
   \Phi_k &= \{\alpha \in \Phi : L_\alpha \subseteq I_k\}, \\
   E_k &= \operatorname{span}_{\mathbb{R}} \Phi_k
   \end{aligned}
   $$
   라 하자.
   - (i) $\mathfrak{t}$는 $\mathfrak{t}_1, \dots, \mathfrak{t}_r$의 내부 직합이고, $I_k$는 반단순이며 $\mathfrak{t}_k$는 $I_k$의 극대 토랄 부분대수이다.
   - (ii) 모든 근은 $\Phi_1, \dots, \Phi_r$ 가운데 정확히 하나에 들고, $j \ne k$이면 $\Phi_j$와 $\Phi_k$는 직교한다. $\alpha \in \Phi_k$이면 $h_\alpha \in \mathfrak{t}_k$이고, $j \ne k$이면 $\alpha$는 $\mathfrak{t}_j$에서 $0$이다.
   - (iii) $\Phi_k$는 $E_k$ 안의 근계이고, $\lambda \in E_k$를 $\mathfrak{t}_k$로의 제한 $\lambda|_{\mathfrak{t}_k}$로 보내는 함수는 $\Phi_k$에서 $\mathfrak{t}_k$에 관한 $I_k$의 근계로의 동형사상이다.
4. (단순과 기약) $L$이 단순인 것은 정확히 $\Phi$가 기약일 때이다. 더 자세히, $I_1, \dots, I_r$이 $L$의 서로 다른 단순 아이디얼 전체이면 (3)의 $\Phi_1, \dots, \Phi_r$은 서로 다르고 $\Phi$의 기약 성분 전체이다.
:::

:::english
Toral and maximal toral subalgebras, diagonalizable and ad-diagonalizable elements, semisimple and simple Lie algebras, direct sums of ideals and simple ideals are as defined for Lie algebras over $\mathbb{C}$. The set of roots $\Phi$, the root spaces $L_\alpha$, the elements $h_\alpha$, and the root system with respect to $\mathfrak{t}$ in $E = \operatorname{span}_{\mathbb{R}} \Phi$ are those of a semisimple Lie algebra. Orthogonal subsets, irreducible root systems and irreducible components are as defined for root systems. $T_A$ is the linear map of a matrix $A$.

1. (Diagonalizable matrices and ad) Let $V$ be a finite-dimensional vector space over $\mathbb{C}$ and let $M$ be a Lie subalgebra of $L(V, V)$. If $x \in M$ is diagonalizable on $V$, then $x$ is ad-diagonalizable in $M$. If $M$ is a Lie subalgebra of $\mathfrak{gl}_n(\mathbb{C})$ and $T_A$ is diagonalizable for some $A \in M$, then $A$ is ad-diagonalizable in $M$. In particular, a Lie subalgebra of $M$ consisting of diagonal matrices is a toral subalgebra of $M$. We do not assume that $M$ is semisimple.

Now let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$. The case $L = \{0_L\}$ is allowed.

2. (Reading off the roots) Let $T$ be an abelian Lie subalgebra of $L$, let $N \ge 0$, and let $x_1, \dots, x_N \in L$ and $\gamma_1, \dots, \gamma_N \in T^\vee$ satisfy the following.
   - For all $j$ we have $x_j \ne 0_L$ and $\gamma_j \ne 0$.
   - For all $j$ and all $h \in T$ we have $[h, x_j] = \gamma_j(h)x_j$.
   - $L = T + \operatorname{span}_{\mathbb{C}}(x_1, \dots, x_N)$.

   Then $T$ is a maximal toral subalgebra of $L$, and the set of roots of $L$ with respect to $T$ is $\{\gamma_1, \dots, \gamma_N\}$.

In (3) and (4), $\mathfrak{t}$ is a maximal toral subalgebra of $L$ and $\Phi$ is the root system of $L$ with respect to $\mathfrak{t}$.

3. (Direct sums of ideals) Let $L$ be the direct sum of ideals $I_1, \dots, I_r$ ($r \ge 0$). For $1 \le k \le r$ put
   $$
   \begin{aligned}
   \mathfrak{t}_k &= \mathfrak{t} \cap I_k, \\
   \Phi_k &= \{\alpha \in \Phi : L_\alpha \subseteq I_k\}, \\
   E_k &= \operatorname{span}_{\mathbb{R}} \Phi_k.
   \end{aligned}
   $$
   - (i) $\mathfrak{t}$ is the internal direct sum of $\mathfrak{t}_1, \dots, \mathfrak{t}_r$, each $I_k$ is semisimple, and $\mathfrak{t}_k$ is a maximal toral subalgebra of $I_k$.
   - (ii) Every root lies in exactly one of $\Phi_1, \dots, \Phi_r$, and $\Phi_j$ and $\Phi_k$ are orthogonal if $j \ne k$. If $\alpha \in \Phi_k$, then $h_\alpha \in \mathfrak{t}_k$, and $\alpha$ vanishes on $\mathfrak{t}_j$ for $j \ne k$.
   - (iii) $\Phi_k$ is a root system in $E_k$, and the function sending $\lambda \in E_k$ to its restriction $\lambda|_{\mathfrak{t}_k}$ is an isomorphism from $\Phi_k$ to the root system of $I_k$ with respect to $\mathfrak{t}_k$.
4. (Simple and irreducible) $L$ is simple exactly when $\Phi$ is irreducible. More precisely, if $I_1, \dots, I_r$ are all the distinct simple ideals of $L$, then the sets $\Phi_1, \dots, \Phi_r$ of (3) are distinct and are all the irreducible components of $\Phi$.
:::

## 직관

구체적인 행렬 리 대수가 주어졌을 때 근계를 알아내는 일은 표를 만드는 일입니다. 대각행렬들을 모아 $T$로 두고, 나머지를 채우는 행렬마다 대각행렬과의 괄호를 계산합니다. 괄호가 자기 자신의 배수로 나오면 그 배수가 범함수 하나를 줍니다. (2)는 이렇게 채운 표가 빠짐없으면 더 할 일이 없다고 말합니다. $T$가 극대라는 것도, 다른 근이 없다는 것도 따로 확인하지 않아도 됩니다. 조건 가운데 $\gamma_j \ne 0$이 중요합니다. $T$와 교환하는 것은 $T$뿐이라는 말이 여기에 들어 있습니다.

(3)과 (4)는 리 대수의 나눔과 근계의 나눔이 같다는 것입니다. 두 아이디얼의 원소는 서로 교환하므로, 한쪽의 $h_\alpha$는 다른 쪽의 근 공간에 $0$으로 작용합니다. $\beta(h_\alpha) = 0$은 근계의 말로 두 근이 수직이라는 뜻입니다. 거꾸로 근이 수직인 두 무리로 나뉘어 있으면, 한 무리의 근과 다른 무리의 근을 더한 것은 근이 될 수 없습니다. 그래서 괄호가 $0$이고, 한 무리의 근 공간은 밖으로 나가지 않는 아이디얼을 이룹니다.

단순인지 알려면 아이디얼을 모두 찾아야 할 것 같지만, 이제는 유한 개의 벡터가 두 무리로 갈라지는지만 보면 됩니다.

## 증명

:::idea
(2)에서는 $T$의 기저와 $x_j$가 모두 $\operatorname{ad}(h)$의 고유벡터이므로 $T$가 토랄이고, 동시 고유공간을 이 벡터들로 직접 적을 수 있다. (3)에서는 $\mathfrak{t}$의 원소의 성분이 $\mathfrak{t}$를 중심화한다는 것을 본다. (4)에서는 직교하는 조각의 근 공간과 $h_\alpha$를 모아 아이디얼을 만든다.
:::

:::hint
(3)의 (i): $h \in \mathfrak{t}$의 $I_k$-성분 $h_k$와 $h' \in \mathfrak{t}$의 괄호는 $[h, h'] = 0_L$의 $I_k$-성분이다.
:::

:::hint
(3)의 (ii): $L_\alpha$는 $1$차원이다. $0$이 아닌 원소의 성분도 모두 $L_\alpha$에 든다.
:::

:::hint
(4): $\alpha \in \Phi_1$, $\beta \in \Phi_2$이고 두 조각이 직교하면 $\alpha + \beta$는 $\alpha$와도 $\beta$와도 직교하지 않는다. 그런 근은 어느 조각에도 들 수 없다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "삼중의 (n)"은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], "토랄의 (n)"은 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], "중심화의 (n)"은 [[centralizer-of-a-maximal-toral-subalgebra|극대 토랄 부분대수의 중심화]], "근계의 (n)"은 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (n)이다. $\langle \cdot, \cdot \rangle$은 근계의 (3)의 내적이고, 근계의 (4)에 의해 $\alpha, \beta \in \Phi$이면 $\langle \beta, \alpha \rangle = 0$인 것은 정확히 $\beta(h_\alpha) = 0$일 때이다.

**1의 증명.** $x$가 $V$에서 대각화 가능이므로 $L(V, V)$ 위의 사상 $\operatorname{ad}(x)$는 대각화 가능이다([[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]]의 (5)의 (i)). $M$은 부분 리 대수이고 $x \in M$이므로 $M$은 이 사상에 대하여 불변이고, $M$으로의 제한은 리 대수 $M$에서의 $\operatorname{ad}(x)$이다. 대각화 가능인 사상을 불변 부분공간에 제한한 것은 대각화 가능이다([[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (2)).

$M \subseteq \mathfrak{gl}_n(\mathbb{C})$이면 $A$를 $T_A$로 보내는 함수는 $M$에서 $L(\mathbb{C}^n, \mathbb{C}^n)$의 부분 리 대수 $M'$으로의 리 대수의 동형사상 $\theta$이다([[lie-algebra|리 대수]]의 (2)의 (iii)). $\operatorname{ad}(A) = \theta^{-1} \circ \operatorname{ad}(T_A) \circ \theta$이므로 같은 항목의 (2)에 의해 $\operatorname{ad}(A)$는 대각화 가능이다. $A$가 대각행렬이면 표준기저의 벡터가 모두 $T_A$의 고유벡터이므로 $T_A$는 대각화 가능이다.

**2의 증명.** *토랄.* $h \in T$라 하자. $T$의 기저 $b_1, \dots, b_s$를 잡으면 $T$가 가환이므로 $[h, b_i] = 0_L$이고, $[h, x_j] = \gamma_j(h)x_j$이다. $b_i$와 $x_j$는 $0_L$이 아니므로 모두 $\operatorname{ad}(h)$의 고유벡터이고, 이들은 $L$을 생성한다. 따라서 $\operatorname{ad}(h)$는 대각화 가능이고(교환하는 대각화 가능 사상의 (1)), $T$는 토랄 부분대수이다.

*동시 고유공간.* $\lambda \in T^\vee$에 대하여 $T$에 관한 동시 고유공간을 $L_\lambda$라 하고, $\gamma_j = \lambda$인 $x_j$ 전체가 생성하는 부분공간을 $M_\lambda$라 하자. 다만 $\lambda = 0$이면 $M_0 = T$로 둔다. $\gamma_j \ne 0$이므로 $0$에 해당하는 $x_j$는 없다. $M_\lambda \subseteq L_\lambda$이다. $x \in L_\lambda$라 하자. 셋째 조건에 의해 $x$는 서로 다른 유한 개의 $\mu$에 대한 $y_\mu \in M_\mu \subseteq L_\mu$의 합이다. $L$은 $\{0_L\}$이 아닌 동시 고유공간들의 내부 직합이므로(토랄의 (5)의 (i)) $x$를 이렇게 쓰는 방법은 하나뿐이고, $x \in L_\lambda$이므로 $x = y_\lambda \in M_\lambda$이거나 $x = 0_L$이다. 따라서 $L_\lambda = M_\lambda$이다.

특히 $C_L(T) = L_0 = T$이므로 $T$는 극대이다(중심화의 (3)). $\lambda \ne 0$일 때 $L_\lambda \ne \{0_L\}$인 것은 정확히 어떤 $j$에서 $\gamma_j = \lambda$일 때이므로 근의 집합은 $\{\gamma_1, \dots, \gamma_N\}$이다.

**3의 증명.** $I_k$는 반단순이다([[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (1)). $j \ne k$이면 $[I_j, I_k] = \{0_L\}$이고, $x, y \in L$의 $I_k$-성분을 $x_k$, $y_k$로 쓰면 $[x, y]$의 $I_k$-성분은 $[x_k, y_k]$이다([[direct-sum-of-lie-algebras|리 대수의 직합]]의 (4)). 따라서
$$
[x, y_k] = [x_k, y_k]
$$
도 $[x, y]$의 $I_k$-성분이다.

*$\mathfrak{t}$의 분해.* $h, h' \in \mathfrak{t}$이면 $[h', h_k]$는 $[h', h] = 0_L$의 $I_k$-성분이므로 $0_L$이다. 곧 $h_k \in C_L(\mathfrak{t}) = \mathfrak{t}$이고(중심화의 (1)) $h_k \in \mathfrak{t}_k$이다. $h = h_1 + \cdots + h_r$이고 $L$이 $I_1, \dots, I_r$의 내부 직합이므로 $\mathfrak{t}$는 $\mathfrak{t}_1, \dots, \mathfrak{t}_r$의 내부 직합이다.

*근의 분할.* $\alpha \in \Phi$이고 $x \in L_\alpha$, $x \ne 0_L$이라 하자. $h \in \mathfrak{t}$이면 $[h, x_k]$는 $[h, x] = \alpha(h)x$의 $I_k$-성분 $\alpha(h)x_k$이므로 $x_k \in L_\alpha$이다. $L_\alpha$는 $1$차원이므로([[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (1)) $x_k$는 모두 $x$의 배수이다. $x \ne 0_L$이므로 $x_k \ne 0_L$인 $k$가 있고, 그러면 $x \in I_k$, $L_\alpha \subseteq I_k$이다. $j \ne k$이면 $I_j \cap I_k = \{0_L\}$이므로 이런 $k$는 하나뿐이다. 곧 $\alpha$는 정확히 하나의 $\Phi_k$에 든다.

$\alpha \in \Phi_k$라 하자. $j \ne k$이고 $h \in \mathfrak{t}_j$이면 $\alpha(h)x = [h, x] \in [I_j, I_k] = \{0_L\}$이므로 $\alpha(h) = 0$이다. $I_k$는 아이디얼이므로 $[L_\alpha, L_{-\alpha}] \subseteq I_k$이고, 삼중의 (2)의 (iii)에 의해 $h_\alpha \in I_k \cap \mathfrak{t} = \mathfrak{t}_k$이다. 따라서 $\beta \in \Phi_j$, $j \ne k$이면 $\beta(h_\alpha) = 0$이고 $\beta$와 $\alpha$는 직교한다. 이로써 (ii)를 보였다.

*$I_k$의 근.* $[h, x] \in I_k$($h \in \mathfrak{t}$, $x \in I_k$)이므로 $I_k$는 $I_k \cap \mathfrak{t} = \mathfrak{t}_k$와 $I_k \cap L_\alpha$($\alpha \in \Phi$)의 내부 직합이다(토랄의 (5)의 (i)). $I_k \cap L_\alpha$는 $\alpha \in \Phi_k$이면 $L_\alpha$이고, 아니면 $L_\alpha$가 다른 $I_j$에 포함되므로 $\{0_L\}$이다. $\alpha \in \Phi_k$마다 $L_\alpha$의 $0_L$이 아닌 원소 $x_\alpha$를 잡으면 $I_k = \mathfrak{t}_k + \operatorname{span}_{\mathbb{C}}\{x_\alpha : \alpha \in \Phi_k\}$이다. $h \in \mathfrak{t}_k$에서 $[h, x_\alpha] = \alpha(h)x_\alpha$이고, $h_\alpha \in \mathfrak{t}_k$에서 $\alpha(h_\alpha) = 2$이므로 $\alpha|_{\mathfrak{t}_k} \ne 0$이다. $\mathfrak{t}_k$는 가환이므로 반단순 리 대수 $I_k$에 (2)를 쓸 수 있다. $\mathfrak{t}_k$는 $I_k$의 극대 토랄 부분대수이고 그 근의 집합은 $\{\alpha|_{\mathfrak{t}_k} : \alpha \in \Phi_k\}$이다. 이로써 (i)을 보였다.

*제한.* $\alpha, \beta \in \Phi_k$이면 $s_\alpha(\beta) = \beta - \beta(h_\alpha)\alpha \in \Phi$이고, 이것은 $j \ne k$인 모든 $\mathfrak{t}_j$에서 $0$이다. $\Phi_j$의 근 $\gamma$는 $h_\gamma \in \mathfrak{t}_j$에서 값이 $2$이므로 $s_\alpha(\beta) \in \Phi_k$이다. 따라서 $\Phi_k$는 $E_k$ 안의 근계이다([[root-system|근계]]의 (5)). $\lambda \in E_k$를 $\lambda|_{\mathfrak{t}_k}$로 보내는 함수 $\rho$는 $\mathbb{R}$-선형이고 $\Phi_k$를 $I_k$의 근의 집합 위로 보내므로, $E_k$를 그 근들이 실수 위에서 생성하는 공간 위로 보낸다. $\lambda \in E_k$이고 $\lambda|_{\mathfrak{t}_k} = 0$이면, $\lambda$는 나머지 $\mathfrak{t}_j$에서도 $0$이므로 $\lambda = 0$이다. 곧 $\rho$는 벡터공간의 동형사상이다.

$\alpha \in \Phi_k$라 하자. $\rho$가 단사이므로 $I_k$에서 근 $\rho(\alpha)$의 근 공간은 $L_\alpha$이고, $\rho(-\alpha)$의 근 공간은 $L_{-\alpha}$이다. $h_\alpha$는 $[L_\alpha, L_{-\alpha}]$의 원소 가운데 $\alpha$의 값이 $2$인 하나뿐인 원소이므로(삼중의 (2)의 (iii)) $I_k$에서 만든 $h_{\rho(\alpha)}$와 같다. 따라서 $\beta \in \Phi_k$이면 근계의 (4)에 의해 $n(\rho(\beta), \rho(\alpha)) = \rho(\beta)(h_\alpha) = \beta(h_\alpha) = n(\beta, \alpha)$이다. $\rho$는 근계의 동형사상이다.

**4의 증명.** *단순이면 기약이다.* $L$이 단순이라 하자. $L \ne \{0_L\}$이므로 $\Phi \ne \emptyset$이다(분해의 (4)). $\Phi = \Psi_1 \cup \Psi_2$이고 $\Psi_1$, $\Psi_2$가 공집합이 아니며 서로 직교한다고 가정하자.
$$
M = \sum_{\alpha \in \Psi_1} \bigl(L_\alpha + \operatorname{span}_{\mathbb{C}}(h_\alpha)\bigr)
$$
가 $L$의 아이디얼임을 보인다. $L$은 $\mathfrak{t}$와 근 공간들로 생성되므로, $\alpha \in \Psi_1$일 때 이들과 $L_\alpha$, $h_\alpha$의 괄호가 $M$에 드는지 보면 된다. $[\mathfrak{t}, L_\alpha] \subseteq L_\alpha$이고 $[\mathfrak{t}, h_\alpha] = \{0_L\}$이다. $\beta \in \Phi$라 하자.

- $\beta \in \Psi_2$일 때: $\beta(h_\alpha) = 0$이므로 $L_\beta$와 $h_\alpha$의 괄호는 $0_L$이다. $\langle \alpha + \beta, \alpha \rangle = \langle \alpha, \alpha \rangle \ne 0$이고 $\langle \alpha + \beta, \beta \rangle = \langle \beta, \beta \rangle \ne 0$이므로 $\alpha + \beta$는 $0$이 아니고, $\Psi_2$에도 $\Psi_1$에도 들지 않는다. 따라서 $[L_\beta, L_\alpha] = \{0_L\}$이다(분해의 (2)).
- $\beta \in \Psi_1$일 때: $L_\beta$와 $h_\alpha$의 괄호는 $L_\beta \subseteq M$에 든다. $\alpha + \beta = 0$이면 $[L_\beta, L_\alpha] = \operatorname{span}_{\mathbb{C}}(h_\alpha) \subseteq M$이다. $\alpha + \beta \in \Phi$이면, 이것은 $\Psi_2$의 모든 원소와 직교하고 자기 자신과는 직교하지 않으므로 $\Psi_1$에 들고, $[L_\beta, L_\alpha] \subseteq L_{\alpha + \beta} \subseteq M$이다. 그 밖에는 $[L_\beta, L_\alpha] = \{0_L\}$이다.

따라서 $M$은 아이디얼이다. $\Psi_1 \ne \emptyset$이므로 $M \ne \{0_L\}$이다. $\beta \in \Psi_2$를 잡으면 $\beta \notin \Psi_1$이고($\beta$는 자기 자신과 직교하지 않는다), $M$은 $\mathfrak{t}$와 $L_\alpha$($\alpha \in \Psi_1$)의 합에 포함되므로 분해의 (1)에 의해 $L_\beta \cap M = \{0_L\}$이다. 곧 $M \ne L$이고, 이것은 $L$이 단순이라는 것에 모순이다. 그러므로 $\Phi$는 기약이다.

*기약 성분.* $I_1, \dots, I_r$이 $L$의 서로 다른 단순 아이디얼 전체라 하자. $L$은 이들의 직합이다(단순 아이디얼로의 분해의 (2)와 (3)). (3)에 의해 $\Phi_1, \dots, \Phi_r$은 둘씩 서로 직교하고 합집합은 $\Phi$이며, $\Phi_k$는 단순 리 대수 $I_k$의 근계와 동형이다. 앞에서 보인 것에 의해 그 근계는 기약이므로 $\Phi_k$도 기약이다([[irreducible-root-system|기약 근계와 가장 높은 근]]의 (6)). 특히 $\Phi_k \ne \emptyset$이고, 서로 공통 원소가 없으므로 서로 다르다. 같은 항목의 (2)에 의해 이런 부분집합들의 집합은 하나뿐이므로 $\Phi_1, \dots, \Phi_r$은 $\Phi$의 기약 성분 전체이다.

*기약이면 단순이다.* $\Phi$가 기약이면 기약 성분은 하나이므로 $r = 1$이고, $L$은 단순이다(단순 아이디얼로의 분해의 (2)).
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$에 (2)를 쓰기]
$T = \operatorname{span}_{\mathbb{C}}(H)$이고 $x_1 = X$, $x_2 = Y$라 합시다. $[H, X] = 2X$이고 $[H, Y] = -2Y$이므로 $\gamma_1(H) = 2$, $\gamma_2(H) = -2$입니다. $L = T + \operatorname{span}_{\mathbb{C}}(X, Y)$이므로 (2)에 의해 $T$는 극대 토랄 부분대수이고 근은 $\gamma_1$과 $\gamma_2 = -\gamma_1$뿐입니다. 이 근계는 두 조각으로 나누려 해도 $\langle \gamma_1, \gamma_2 \rangle \ne 0$이라 직교하지 않습니다. $\mathfrak{sl}_2(\mathbb{C})$가 단순이라는 것과 맞습니다.
:::

:::example[두 개의 $\mathfrak{sl}_2(\mathbb{C})$의 직합]
$L = \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$에서 $\mathfrak{t} = \{(aH, bH) : a, b \in \mathbb{C}\}$라 합시다. 근은 $(aH, bH)$에서의 값이 $2a, -2a, 2b, -2b$인 네 개입니다. 앞의 둘이 $\Phi_1$, 뒤의 둘이 $\Phi_2$이고 두 조각은 직교합니다. 근계는 기약이 아니고, $L$은 두 성분을 아이디얼로 가지므로 단순이 아닙니다. 기약 성분도 단순 아이디얼도 둘입니다.
:::

:::counterexample[ad-대각화 가능하지만 대각화 가능하지 않은 행렬]
(1)의 역은 성립하지 않습니다. $M = \operatorname{span}_{\mathbb{C}}(X)$는 $\mathfrak{gl}_2(\mathbb{C})$의 $1$차원 부분 리 대수입니다. $M$은 가환이므로 $M$에서 $\operatorname{ad}(X)$는 영사상이고 대각화 가능입니다. 그런데 $X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$는 $\mathbb{C}^2$에서 대각화 가능이 아닙니다.
:::

:::counterexample[자기 자신을 중심화하지만 토랄이 아닌 가환 부분대수]
$\mathfrak{sl}_2(\mathbb{C})$에서 $A = \operatorname{span}_{\mathbb{C}}(X)$는 가환이고 $X$와 교환하는 원소는 $X$의 배수뿐입니다. 곧 $C_L(A) = A$입니다. 그러나 $\operatorname{ad}(X)$는 $0$이 아닌 멱영사상이므로 대각화 가능이 아니고, $A$는 토랄 부분대수가 아닙니다. (2)에서 나머지를 채우는 벡터가 괄호의 고유벡터라는 조건을 뺄 수 없는 까닭입니다.
:::

## 확인 질문

:::check[(2)에서 $\gamma_j \ne 0$이라는 조건을 빼면 무엇이 잘못되는가?]
$T$가 극대가 아닐 수 있습니다. $L = \mathfrak{sl}_2(\mathbb{C})$에서 $T = \{0_L\}$이고 $x_1, x_2, x_3$이 $H, X, Y$이면 나머지 조건은 모두 성립하고 $\gamma_j$는 모두 $0$입니다. 그러나 $\{0_L\}$은 극대 토랄 부분대수가 아닙니다.
:::

:::check[근계의 형이 $\mathrm{A}_1 \times \mathrm{A}_1$인 반단순 리 대수의 아이디얼은 몇 개인가?]
네 개입니다. 기약 성분이 둘이므로 (4)에 의해 단순 아이디얼도 $I_1$, $I_2$ 둘입니다. 반단순 리 대수의 아이디얼은 단순 아이디얼 몇 개의 합이므로 $\{0_L\}$, $I_1$, $I_2$, $L$뿐입니다.
:::
