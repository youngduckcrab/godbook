---
title: 단순근 벡터로 된 생성원
title_en: Generators of a Semisimple Lie Algebra by Simple Root Vectors
aliases: [슈발레 생성원, 반단순 리 대수의 생성원, 삼각분해, Chevalley generators, triangular decomposition]
kind: theorem
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 복소 반단순 리 대수는 단순근마다 하나씩 고른 근 벡터와 그 짝으로 생성된다. 이 생성원 사이의 괄호는 카르탕 행렬의 성분으로 적히고, 양근의 근 벡터는 단순근 벡터의 괄호를 거듭하여 얻는다.
requires: [root-space-decomposition, sl2-triple-of-a-root, root-system-of-a-semisimple-lie-algebra, base-of-a-root-system, cartan-matrix-of-a-root-system, ideals-and-centralizers-in-a-lie-algebra, dimension-over-a-field, lie-algebra, radical-of-a-lie-algebra, toral-subalgebra, internal-direct-sum-of-submodules, root-spaces-are-one-dimensional, root-strings-in-a-semisimple-lie-algebra, simple-reflections-and-height, root-system-of-sl-n, roots-of-orthogonal-and-symplectic, two-roots-in-a-root-system]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.4 Semisimplicity, Proposition 2.4.6, p.75; 2.2 Lie algebras of Cartan–Killing type, Example 2.2.12, p.58–59, Remark 2.2.14, p.59, Remark 2.2.15 의 (c’), p.61, Exercise 2.2.19, p.62; 2.3 The Weyl group, Remark 2.3.5, p.65"
    checked: original
    note: "Proposition 2.4.6 이 단순근의 e_i, f_i 가 리 대수를 생성한다는 (3)의 내용이다. 증명의 길은 같다. 출처는 높이에 대한 귀납으로 근 공간이 하나씩 들어간다는 것을 보이고, 이 항목은 단순근을 하나씩 더하는 열을 따라 근 벡터를 괄호로 적은 (2)를 먼저 세운다. (2)에서 쓰는 열은 Remark 2.3.5 에 있다. 출처는 뒤에서부터의 부분합이 근인 열을 잡고, 순서를 뒤집으면 이 항목의 열이다. Remark 2.2.14 는 (1)의 관계식과, e_i 가 0 이 아닌 스칼라배를 빼고 정해지고 f_i 는 e_i 로 정해진다는 (4)의 내용을 적으며, e_i, f_i 를 Chevalley generators 라 부른다. 예 '$\\mathfrak{sl}_n(\\mathbb{C})$의 생성원' 의 e_i, f_i 는 Example 2.2.12 의 것과 같고, 확인 질문 '$i \\ne j$이고 $c_{ij} = 0$이면 $[e_i, e_j]$는 무엇인가?' 는 Exercise 2.2.19 의 한 방향이다."
  - ref: etingof-lie-groups
    loc: "24절 Construction of a semisimple Lie algebra from a Dynkin diagram, 24.1 Serre relations, Theorem 24.1, p.122–123"
    checked: original
    note: "Theorem 24.1 의 (i)이 생성한다는 것이고, (ii)의 앞부분이 (1)의 관계식이다. (3)의 삼각분해는 정리 앞의 글에 있다. 출처는 생성되지 않는 근 공간이 있다고 하고 높이가 가장 작은 것을 잡아 모순을 얻는다. 출처의 카르탕 행렬은 괄호 [h_i, e_j] 의 계수를 (i, j) 성분으로 하므로 이 항목의 c_ij 와 첨자가 같다. 책에 따라 이 행렬의 전치를 카르탕 행렬이라 하므로 견줄 때 첨자를 확인해야 한다. 정리 다음의 글은 a_ij = 0 이면 [e_i, e_j] = 0 이라고 적으며, 확인 질문 '$i \\ne j$이고 $c_{ij} = 0$이면 $[e_i, e_j]$는 무엇인가?' 의 답과 같다."
  - ref: hall-groups-and-representations
    loc: "6장 The Representations of SU(3), and Beyond, 7절 Complex Semisimple Lie Algebras, Theorem 6.32, p.117"
    checked: original
    note: "단순근마다 근 벡터 X_i, Y_i 를 골라 H_i = [X_i, Y_i] 와 함께 sl(2; C) 와 동형인 부분대수를 이루게 할 수 있고 H_i 들이 카르탕 부분대수의 기저라는 것을 증명 없이 적는다. (1)의 첫 문장과 [e_i, f_i] = h_i 에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근의 집합과 근 공간 $L_\alpha$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$와 $\mathfrak{sl}_2$-삼중은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], 근계 $\Phi$는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], 밑과 양근 $\Phi^+$, 음근 $\Phi^-$는 [[base-of-a-root-system|근계의 밑]], 카르탕 행렬의 성분 $c_{ij}$는 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]], 되풀이한 괄호와 생성하는 부분 리 대수는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이다.

$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. $L = \{0_L\}$도 허락한다. $\Phi$를 $\mathfrak{t}$에 관한 $L$의 근계, $\{\alpha_1, \dots, \alpha_\ell\}$을 그 밑이라 하고 $\alpha_i$는 서로 다르다고 하자. $\ell = \dim_{\mathbb{C}} \mathfrak{t}$이다. $1 \le i \le \ell$마다 $0_L$이 아닌 $e_i \in L_{\alpha_i}$를 하나 잡고, $h_i = h_{\alpha_i}$로 두고, $[e_i, f_i] = h_i$인 하나뿐인 $f_i \in L_{-\alpha_i}$를 잡는다. $e_1, \dots, e_\ell, f_1, \dots, f_\ell$을 $\alpha_1, \dots, \alpha_\ell$에 관한 $L$의 **단순근 벡터 생성원**(Chevalley generators)이라 한다. $L_\beta$($\beta \in \Phi^+$) 전체의 합을 $\mathfrak{n}^+$, $L_{-\beta}$($\beta \in \Phi^+$) 전체의 합을 $\mathfrak{n}^-$로 쓴다. $\ell = 0$이면 둘 다 $\{0_L\}$이다. 다음이 성립한다. $i$, $j$는 $1$부터 $\ell$까지의 정수이다.

1. (관계식) $h_1, \dots, h_\ell$은 $\mathfrak{t}$의 기저이고
   $$
   \begin{aligned}
   &[h_i, h_j] = 0_L, \\
   &[h_i, e_j] = c_{ij}e_j, \\
   &[h_i, f_j] = -c_{ij}f_j, \\
   &[e_i, f_i] = h_i, \\
   &[e_i, f_j] = 0_L \quad (i \ne j)
   \end{aligned}
   $$
   이다.
2. (근 벡터를 괄호로 적기) $k \ge 1$이고, $1$부터 $\ell$까지의 정수의 열 $i_1, \dots, i_k$가 $1 \le m \le k$인 모든 $m$에서 $\alpha_{i_1} + \cdots + \alpha_{i_m} \in \Phi$를 만족한다고 하자. $\beta = \alpha_{i_1} + \cdots + \alpha_{i_k}$라 하면, $e_{i_k}, \dots, e_{i_2}, e_{i_1}$의 되풀이한 괄호는 $0_L$이 아니고 $L_\beta$를 생성하며, $f_{i_k}, \dots, f_{i_2}, f_{i_1}$의 되풀이한 괄호는 $0_L$이 아니고 $L_{-\beta}$를 생성한다. 모든 $\beta \in \Phi^+$에 이런 열이 있다.
3. (생성과 삼각분해) $\mathfrak{n}^+$는 $e_1, \dots, e_\ell$이, $\mathfrak{n}^-$는 $f_1, \dots, f_\ell$이 생성하는 $L$의 부분 리 대수이고, 벡터공간 $L$은 $\mathfrak{n}^-$, $\mathfrak{t}$, $\mathfrak{n}^+$의 [[internal-direct-sum-of-submodules|내부 직합]]이다. $e_1, \dots, e_\ell, f_1, \dots, f_\ell$은 리 대수 $L$을 생성한다. 따라서 $L'$이 $\mathbb{C}$ 위의 리 대수이고 두 리 대수 준동형 $L \to L'$이 모든 $e_i$와 $f_i$에서 같은 값을 가지면 둘은 같다.
4. (다른 선택) $\alpha_1, \dots, \alpha_\ell$에 관한 $L$의 단순근 벡터 생성원은 정확히 $0$이 아닌 복소수 $c_1, \dots, c_\ell$에 대한
   $$
   \begin{aligned}
   &c_1e_1, \dots, c_\ell e_\ell, \\
   &c_1^{-1}f_1, \dots, c_\ell^{-1}f_\ell
   \end{aligned}
   $$
   이다.
:::

:::english
The set of roots and the root spaces $L_\alpha$, the elements $h_\alpha$ and $\mathfrak{sl}_2$-triples, the root system $\Phi$, bases, positive roots $\Phi^+$ and negative roots $\Phi^-$, the entries $c_{ij}$ of the Cartan matrix, iterated brackets and generated subalgebras are as defined earlier.

Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and $\mathfrak{t}$ a maximal toral subalgebra of $L$. The case $L = \{0_L\}$ is allowed. Let $\Phi$ be the root system of $L$ with respect to $\mathfrak{t}$ and $\{\alpha_1, \dots, \alpha_\ell\}$ a base with distinct $\alpha_i$. Then $\ell = \dim_{\mathbb{C}} \mathfrak{t}$. For each $1 \le i \le \ell$ choose $e_i \in L_{\alpha_i}$ with $e_i \ne 0_L$, put $h_i = h_{\alpha_i}$, and take the unique $f_i \in L_{-\alpha_i}$ with $[e_i, f_i] = h_i$. We call $e_1, \dots, e_\ell, f_1, \dots, f_\ell$ the **Chevalley generators** of $L$ for $\alpha_1, \dots, \alpha_\ell$. Write $\mathfrak{n}^+$ for the sum of all $L_\beta$ and $\mathfrak{n}^-$ for the sum of all $L_{-\beta}$, $\beta \in \Phi^+$. If $\ell = 0$, both are $\{0_L\}$. The following hold, where $i$ and $j$ are integers from $1$ to $\ell$.

1. (Relations) $h_1, \dots, h_\ell$ is a basis of $\mathfrak{t}$, and $[h_i, h_j] = 0_L$, $[h_i, e_j] = c_{ij}e_j$, $[h_i, f_j] = -c_{ij}f_j$, $[e_i, f_i] = h_i$, and $[e_i, f_j] = 0_L$ for $i \ne j$.
2. (Root vectors as brackets) Let $k \ge 1$ and let $i_1, \dots, i_k$ be integers from $1$ to $\ell$ such that $\alpha_{i_1} + \cdots + \alpha_{i_m} \in \Phi$ for all $1 \le m \le k$. Put $\beta = \alpha_{i_1} + \cdots + \alpha_{i_k}$. The iterated bracket of $e_{i_k}, \dots, e_{i_2}, e_{i_1}$ is not $0_L$ and spans $L_\beta$, and the iterated bracket of $f_{i_k}, \dots, f_{i_2}, f_{i_1}$ is not $0_L$ and spans $L_{-\beta}$. Every $\beta \in \Phi^+$ admits such a sequence.
3. (Generation and triangular decomposition) $\mathfrak{n}^+$ is the subalgebra of $L$ generated by $e_1, \dots, e_\ell$, and $\mathfrak{n}^-$ is the one generated by $f_1, \dots, f_\ell$. As a vector space, $L$ is the internal direct sum of $\mathfrak{n}^-$, $\mathfrak{t}$ and $\mathfrak{n}^+$. The elements $e_1, \dots, e_\ell, f_1, \dots, f_\ell$ generate the Lie algebra $L$. Hence, if $L'$ is a Lie algebra over $\mathbb{C}$ and two Lie algebra homomorphisms $L \to L'$ agree on all $e_i$ and $f_i$, they are equal.
4. (Other choices) The Chevalley generators of $L$ for $\alpha_1, \dots, \alpha_\ell$ are exactly $c_1e_1, \dots, c_\ell e_\ell, c_1^{-1}f_1, \dots, c_\ell^{-1}f_\ell$ for nonzero complex numbers $c_1, \dots, c_\ell$.
:::

## 직관

근계는 밑만 알면 되살아났습니다. 리 대수에서도 같은 일이 일어납니다. 단순근마다 근 벡터를 하나씩 쥐고 있으면, 나머지 근 벡터는 괄호를 거듭해서 모두 만들 수 있습니다.

그 까닭은 두 사실을 겹쳐 보면 보입니다. 하나는 근계의 사실입니다. 양근은 단순근에서 출발해 단순근을 하나씩 더해 닿을 수 있고, 가는 길에 만나는 합도 모두 근입니다. 다른 하나는 리 대수의 사실입니다. 두 근의 합이 근이면 근 벡터의 괄호는 $0$이 아닙니다. 그래서 한 걸음마다 괄호를 하나씩 씌우면 끝까지 $0$이 되지 않고 목적지의 근 공간에 닿습니다.

(1)의 관계식에는 정수 $c_{ij}$밖에 나오지 않습니다. 생성원 사이의 괄호를 적는 데 필요한 자료가 카르탕 행렬 하나라는 뜻입니다. 특히 $i \ne j$일 때 $e_i$와 $f_j$가 교환하는 것은 단순근의 차가 근이 아니라는 사실을 옮긴 것입니다.

(3)의 분해는 행렬을 위삼각 부분, 대각 부분, 아래삼각 부분으로 나누는 것과 닮았습니다. $\mathfrak{sl}_n(\mathbb{C})$에서는 정말로 그 분해입니다.

## 증명

:::idea
관계식은 근 공간의 괄호 규칙에서 바로 나온다. 양근 $\beta$에 이르는 길 $\alpha_{i_1}, \alpha_{i_1} + \alpha_{i_2}, \dots$를 따라 괄호를 씌우면, 합이 근일 때 근 공간의 괄호가 $0$이 아니라는 사실 때문에 $L_\beta$의 생성원을 얻는다. $h_i = [e_i, f_i]$가 $\mathfrak{t}$를 채운다.
:::

:::hint
$i \ne j$이면 $\alpha_i - \alpha_j$는 근도 아니고 $0$도 아니다.
:::

:::hint
$\alpha, \gamma, \alpha + \gamma$가 모두 근이면 $L_\alpha$와 $L_\gamma$의 $0$이 아닌 두 원소의 괄호는 $0$이 아니다. $k$에 대한 귀납에 쓴다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "일차원의 (n)"은 [[root-spaces-are-one-dimensional|근 공간은 1차원이다]], "리 근열의 (n)"은 [[root-strings-in-a-semisimple-lie-algebra|반단순 리 대수의 근열]], "근계의 (n)"은 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], "밑의 (n)"은 [[base-of-a-root-system|근계의 밑]], "생성의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (n)이다. $f_i$가 하나뿐이라는 것은 일차원의 (4)의 (i)이다.

**1의 증명.** 첫 문장은 근계의 (5)의 (i)이다. $\mathfrak{t}$는 가환이므로([[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (2)) $[h_i, h_j] = 0_L$이다. $e_j \in L_{\alpha_j}$이므로 $[h_i, e_j] = \alpha_j(h_i)e_j$이고, 근계의 (5)의 (iii)에 의해 $\alpha_j(h_i) = c_{ij}$이다. $f_j \in L_{-\alpha_j}$이므로 $[h_i, f_j] = -c_{ij}f_j$이다. $[e_i, f_i] = h_i$는 $f_i$의 정의이다. $i \ne j$이면 밑의 (4)의 (iii)에 의해 $\alpha_i - \alpha_j \notin \Phi$이고, $\alpha_i \ne \alpha_j$이므로 $\alpha_i - \alpha_j \ne 0$이다. 분해의 (2)에 의해 $[e_i, f_j] = 0_L$이다.

**2의 증명.** $k$에 대한 귀납으로 보인다. $k = 1$이면 되풀이한 괄호는 $e_{i_1}$이고, $L_{\alpha_{i_1}}$은 $1$차원이므로(일차원의 (1)) $e_{i_1}$으로 생성된다. $k \ge 2$라 하고 $\gamma = \alpha_{i_1} + \cdots + \alpha_{i_{k-1}}$, $w$를 $e_{i_{k-1}}, \dots, e_{i_1}$의 되풀이한 괄호라 하자. 가정에 의해 $\gamma \in \Phi$이고, 귀납 가정에 의해 $w$는 $L_\gamma$의 $0_L$이 아닌 원소이다. $\alpha_{i_k} + \gamma = \beta \in \Phi$이므로 리 근열의 (3)의 (i)에 의해 $[e_{i_k}, w]$는 $0_L$이 아닌 $L_\beta$의 원소이다. $L_\beta$는 $1$차원이므로 $[e_{i_k}, w]$로 생성된다. $f$에 대해서는 $\Phi$에서 $-\alpha_{i_1} - \cdots - \alpha_{i_m}$도 근이므로 $e_i$를 $f_i$로, $\alpha_i$를 $-\alpha_i$로 바꾸어 같은 논법을 쓴다. 마지막 문장은 [[simple-reflections-and-height|단순근의 반사와 근의 높이]]의 (5)이다.

**3의 증명.** $\Phi$는 $\Phi^+$와 $\Phi^- = -\Phi^+$의 합집합이고 둘은 만나지 않으므로(밑의 (4)의 (ii)), 분해의 (1)에 의해 $L$은 $\mathfrak{n}^-$, $\mathfrak{t}$, $\mathfrak{n}^+$의 내부 직합이다.

$\beta, \gamma \in \Phi^+$이면 $\beta + \gamma$는 $\Phi^+$에 들거나 근이 아니다(밑의 (4)의 (iv)). $\beta$와 $\gamma$의 계수는 모두 $0$ 이상이고 모두 $0$은 아니므로 $\beta + \gamma \ne 0$이다. 따라서 분해의 (2)에 의해 $[L_\beta, L_\gamma] \subseteq \mathfrak{n}^+$이고, $\mathfrak{n}^+$는 $L$의 부분 리 대수이다. $e_1, \dots, e_\ell$이 생성하는 부분 리 대수는 $\mathfrak{n}^+$에 포함되고, (2)에 의해 모든 $L_\beta$($\beta \in \Phi^+$)를 포함하므로 $\mathfrak{n}^+$이다. $\mathfrak{n}^-$도 같다.

$e_i$, $f_i$ 전체가 생성하는 부분 리 대수를 $P$라 하자. $P$는 $\mathfrak{n}^+$와 $\mathfrak{n}^-$를 포함하고, $h_i = [e_i, f_i] \in P$이므로 (1)에 의해 $\mathfrak{t}$도 포함한다. 그러므로 $P = L$이다. $\ell = 0$이면 $L = \{0_L\}$이고([[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (6)) 공집합이 생성하는 부분 리 대수도 $\{0_L\}$이다. 마지막 문장은 생성의 (5)의 (v)이다.

**4의 증명.** 단순근 벡터 생성원은 $i$마다 $\alpha_i$의 $\mathfrak{sl}_2$-삼중 $e_i, h_i, f_i$를 하나씩 고른 것이다. 일차원의 (4)의 (ii)에 의해 $\alpha_i$의 $\mathfrak{sl}_2$-삼중은 정확히 $0$이 아닌 복소수 $c$에 대한 $ce_i, h_i, c^{-1}f_i$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_n(\mathbb{C})$의 생성원]
$\mathfrak{t}$가 대각행렬 전체이고 단순근이 $\varepsilon_i - \varepsilon_{i+1}$이면([[root-system-of-sl-n|slₙ(ℂ)의 근계]]의 (4)) $e_i = E_{i,i+1}$, $f_i = E_{i+1,i}$로 잡을 수 있습니다. $\mathfrak{n}^+$는 대각선 위쪽에만 성분이 있는 행렬 전체, $\mathfrak{n}^-$는 아래쪽에만 성분이 있는 행렬 전체입니다. 대각선에서 먼 자리는 괄호를 거듭해 얻습니다. $n = 4$이면
$$
\begin{aligned}
&[E_{2,3}, E_{1,2}] = -E_{1,3}, \\
&[E_{3,4}, -E_{1,3}] = E_{1,4}
\end{aligned}
$$
입니다. $15$차원인 $\mathfrak{sl}_4(\mathbb{C})$를 행렬 여섯 개가 생성합니다.
:::

:::example[$\mathrm{B}_2$형의 관계식]
[[roots-of-orthogonal-and-symplectic|직교 리 대수와 심플렉틱 리 대수의 근계]]의 (2)–(4)에서 $L = \mathfrak{so}_5(\mathbb{C})$이고 $\alpha_1 = \varepsilon_1 - \varepsilon_2$, $\alpha_2 = \varepsilon_2$라 합시다. $\alpha_1$이 긴 근입니다. $h_1 = d_1 - d_2$, $h_2 = 2d_2$이므로
$$
\begin{aligned}
c_{12} &= \alpha_2(h_1) = -1, \\
c_{21} &= \alpha_1(h_2) = -2
\end{aligned}
$$
입니다. 따라서 $[h_1, e_2] = -e_2$이고 $[h_2, e_1] = -2e_1$입니다. 두 식의 계수가 다르므로 첨자의 순서를 바꾸어 적으면 틀린 식이 됩니다. 양근은 $\alpha_1$, $\alpha_2$, $\alpha_1 + \alpha_2$, $\alpha_1 + 2\alpha_2$이고, 뒤의 두 근 공간은 $[e_2, e_1]$과 $[e_2, [e_2, e_1]]$로 생성됩니다.
:::

:::counterexample[부분합이 근이 아니면 되풀이한 괄호가 $0$이 될 수 있다]
$\mathfrak{sl}_4(\mathbb{C})$에서 $\alpha_1 + \alpha_2 + \alpha_3 = \varepsilon_1 - \varepsilon_4$는 근입니다. 이 합을 $\alpha_1, \alpha_3, \alpha_2$의 순서로 더하면 둘째 부분합 $\alpha_1 + \alpha_3$이 근이 아니고, $[e_2, [e_3, e_1]] = [E_{2,3}, [E_{3,4}, E_{1,2}]] = O$입니다. (2)에서 모든 부분합이 근이라고 가정한 까닭입니다.
:::

:::counterexample[$e_i$만으로는 전체를 얻지 못한다]
$\mathfrak{sl}_2(\mathbb{C})$에서 $e_1 = E_{1,2}$ 하나가 생성하는 부분 리 대수는 $\operatorname{span}_{\mathbb{C}}(E_{1,2})$로 $1$차원입니다. $\ell \ge 1$이면 $e_1, \dots, e_\ell$이 생성하는 $\mathfrak{n}^+$는 $\mathfrak{t}$와 $\{0_L\}$에서만 만나므로 $L$이 아닙니다.
:::

## 확인 질문

:::check[$i \ne j$이고 $c_{ij} = 0$이면 $[e_i, e_j]$는 무엇인가?]
$0_L$입니다. $c_{ij} = n(\alpha_j, \alpha_i) = 0$이고 $\alpha_j - \alpha_i$는 근이 아니므로, [[two-roots-in-a-root-system|근계의 두 근]]의 (4)에서 $\alpha_j$를 지나는 $\alpha_i$-근열은 $q = 0$이고 $p = q - n(\alpha_j, \alpha_i) = 0$입니다. 곧 $\alpha_i + \alpha_j$는 근이 아닙니다. $0$도 아니므로 괄호는 $0_L$입니다.
:::

:::check[$L \ne \{0_L\}$일 때 $e_1$ 대신 $2e_1$을 쓰면 $f_1$과 $h_1$은 어떻게 바뀌는가?]
(4)에 의해 $f_1$은 $\frac{1}{2}f_1$로 바뀌고 $h_1$은 그대로입니다. $h_1 = h_{\alpha_1}$은 근만으로 정해지기 때문입니다.
:::
