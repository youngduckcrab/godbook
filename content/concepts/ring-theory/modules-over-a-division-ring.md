---
title: 나눗셈환 위의 가군
title_en: Modules over a Division Ring
aliases: [나눗셈환 위의 벡터공간, 나눗셈환 위의 기저와 차원, 왼쪽 벡터공간, 나눗셈환 위의 차원의 곱셈 공식, 유한 나눗셈환의 원소의 개수, vector space over a division ring, dimension over a division ring, order of a finite division ring]
kind: theorem
field: ring-theory
msc: ["16K40", "15A03"]
level: undergrad
summary: 나눗셈환 위의 유한생성 왼쪽 가군에는 기저가 있고 기저의 길이는 하나로 정해진다. 이것을 차원이라 하며 체 위의 차원의 기본 성질이 그대로 성립한다. 작은 나눗셈환 위의 차원은 두 차원의 곱이고, 유한 나눗셈환의 원소의 개수는 부분체의 원소의 개수의 거듭제곱이다.
requires: [field, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, division-ring, center-and-opposite-ring, independence-and-basis-of-modules, dimension-over-a-field, number-of-elements-of-finite-vector-space, number-of-elements-is-unique, well-ordering-principle, quaternion, finite-set]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:522"
    checked: original
    note: "단순가군의 자기준동형환이 나눗셈환이라는 것이다. 나눗셈환 위의 가군은 이렇게 단순가군을 자기준동형환 위의 가군으로 볼 때 나온다."
  - ref: stacks-project-brauer
    loc: "Tag 074E (5), brauer.tex:280–318; 정의 definition-skew-field 아래의 문단, brauer.tex:52–56"
    checked: original
    note: "출처는 단순가군 M 의 자기준동형환 L 에 대하여 A 가 M 의 L 위의 자기준동형환이라는 것과, 체 위의 차원 사이의 등식 [A : k][L : k] = dim_k(M)² 을 적는다. (4)의 (ii)는 이런 계산에 쓰는 차원의 곱셈 공식이다. 출처는 나눗셈환 위의 모든 가군이 자유 가군이라는 것을 초른의 보조정리로 말하고, 이 항목은 유한생성인 가군만 다룬다."
  - ref: bresar-wedderburn-artin
    loc: "Examples 2.5 (b), p.3"
    checked: original
    note: "출처는 나눗셈환 위의 벡터공간에 기저가 있고 모든 기저의 크기가 같다는 것을 증명을 생략하고 적는다. (1)은 유한생성인 경우에 이것을 증명한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[division-ring|나눗셈환]]이고 $V$가 왼쪽 $D$-가군이라 하자. [[left-module|왼쪽 가군]]의 부분가군, 몫가군, 유한생성과 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]] $D^n$과 내부 직합을 쓴다. 길이 $\operatorname{len}_D$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이다. $m$, $n$은 $0$ 이상인 정수이다.

**기저.** $V$의 원소의 열 $x_1, \dots, x_n$이 ($D$ 위에서) **일차독립**인 것은 정확히 $d_1, \dots, d_n \in D$이고 $\sum_{i=1}^{n} d_i x_i = 0$이면 모든 $d_i = 0$일 때이다. 일차독립이고 $V$를 생성하는 열을 $V$의 ($D$ 위의) **기저**(basis)라 한다. 길이 $0$인 열은 일차독립이고, 그것이 기저인 것은 정확히 $V = \{0\}$일 때이다.

다음이 성립한다. $V$는 유한생성이라 하자.

1. (기저와 차원)
   - (i) $V$를 생성하는 모든 유한 열은 $V$의 기저인 부분열을 갖는다. 특히 $V$에는 기저가 있다.
   - (ii) $V$는 유한 길이이고 $V$의 모든 기저의 길이는 $\operatorname{len}_D V$이다. 이 수를 $V$의 $D$ 위의 **차원**(dimension)이라 하고 $\dim_D V$로 쓴다.
   - (iii) $V$에 길이 $n$인 기저가 있는 것은 정확히 $V \cong D^n$일 때이고, 정확히 $\dim_D V = n$일 때이다. $V'$도 유한생성 왼쪽 $D$-가군이면, $V \cong V'$인 것은 정확히 $\dim_D V = \dim_D V'$일 때이다.
   - (iv) $V$의 일차독립인 열의 길이는 $\dim_D V$ 이하이고, $V$를 생성하는 열의 길이는 $\dim_D V$ 이상이다. 둘 가운데 어느 쪽이든 길이가 $\dim_D V$와 같으면 그 열은 기저이다.
2. (기저로 늘리기와 여가군)
   - (i) $x_1, \dots, x_m$이 $V$의 일차독립인 열이고 $y_1, \dots, y_l$이 $V$를 생성하면, $x_1, \dots, x_m$ 뒤에 $y_1, \dots, y_l$의 어떤 부분열을 이어 놓은 열이 $V$의 기저이다.
   - (ii) $W$가 $V$의 부분가군이면 $W$는 유한생성이고, $V$가 $W$, $W'$의 내부 직합인 부분가군 $W'$이 있으며, $\dim_D V = \dim_D W + \dim_D(V/W)$이다. $W \ne V$이면 $\dim_D W < \dim_D V$이다.
   - (iii) $V'$이 왼쪽 $D$-가군이고 $\varphi : V \to V'$이 $D$-준동형이면 $\dim_D V = \dim_D \operatorname{Ker} \varphi + \dim_D \operatorname{Ran} \varphi$이다.
3. (체) $D$가 [[field|체]]이면 일차독립과 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것과 같고, $V$가 유한생성인 것은 $V$가 [[dimension-over-a-field|유한차원]]이라는 것이며, $\dim_D V$는 그 항목의 차원과 같다.
4. (차원의 곱)
   - (i) $D'$이 $1 \in D' \subseteq D$인 부분환이고 나눗셈환이며, $D$가 왼쪽 $D'$-가군으로 유한생성이라 하자. 그러면 스칼라를 $D'$으로 제한한 $V$도 유한생성이고
     $$
     \begin{aligned}
     \dim_{D'} V &= \dim_{D'} D \\
     &\quad \cdot \dim_D V
     \end{aligned}
     $$
     이다.
   - (ii) $k$가 체이고 $D$가 $k$ 위의 유한차원 나눗셈대수라 하자. 왼쪽 $D$-가군이 유한생성인 것은 정확히 $k$ 위에서 유한차원일 때이고, $\dim_k V = \dim_k D \cdot \dim_D V$이다.
5. (유한 나눗셈환) $D$가 [[finite-set|유한집합]]이라 하자. [[number-of-elements-is-unique|원소의 개수]]를 $|\cdot|$로 쓴다.
   - (i) $V$는 유한집합이고 $|V| = |D|^{\dim_D V}$이다.
   - (ii) $D'$이 $1 \in D' \subseteq D$인 부분환이고 나눗셈환이면 $D$는 유한생성 왼쪽 $D'$-가군이고 $|D| = |D'|^{n}$이다. 여기서 $n = \dim_{D'} D \ge 1$이다. 특히 $q = |Z(D)|$이면 $|D| = q^n$인 정수 $n \ge 1$이 있다.
:::

:::english
Let $D$ be a division ring and $V$ a left $D$-module. We use submodules, quotient modules and finite generation of left modules, homomorphisms of left modules, and the finite direct sums $D^n$ and internal direct sums of left modules. The length $\operatorname{len}_D$ is that of the entry on composition series of a left module, and the conventions on $k$-algebras are those of (6) of the entry on the center and the opposite ring. $m$ and $n$ are integers with $m, n \ge 0$.

**Bases.** A sequence $x_1, \dots, x_n$ in $V$ is **linearly independent** (over $D$) exactly when $d_1, \dots, d_n \in D$ and $\sum_{i=1}^{n} d_i x_i = 0$ imply that all $d_i = 0$. A linearly independent sequence generating $V$ is called a **basis** of $V$ (over $D$). The sequence of length $0$ is linearly independent, and it is a basis exactly when $V = \{0\}$.

The following hold. Let $V$ be finitely generated.

1. (Bases and dimension)
   - (i) Every finite sequence generating $V$ has a subsequence that is a basis of $V$. In particular $V$ has a basis.
   - (ii) $V$ has finite length, and every basis of $V$ has length $\operatorname{len}_D V$. This number is called the **dimension** of $V$ over $D$ and written $\dim_D V$.
   - (iii) $V$ has a basis of length $n$ exactly when $V \cong D^n$, and exactly when $\dim_D V = n$. If $V'$ is also a finitely generated left $D$-module, then $V \cong V'$ exactly when $\dim_D V = \dim_D V'$.
   - (iv) A linearly independent sequence in $V$ has length at most $\dim_D V$, and a sequence generating $V$ has length at least $\dim_D V$. In either case, if the length equals $\dim_D V$, the sequence is a basis.
2. (Extending to a basis, and complements)
   - (i) If $x_1, \dots, x_m$ is a linearly independent sequence in $V$ and $y_1, \dots, y_l$ generates $V$, then $x_1, \dots, x_m$ followed by some subsequence of $y_1, \dots, y_l$ is a basis of $V$.
   - (ii) If $W$ is a submodule of $V$, then $W$ is finitely generated, there is a submodule $W'$ such that $V$ is the internal direct sum of $W$ and $W'$, and $\dim_D V = \dim_D W + \dim_D(V/W)$. If $W \ne V$, then $\dim_D W < \dim_D V$.
   - (iii) If $V'$ is a left $D$-module and $\varphi : V \to V'$ a $D$-homomorphism, then $\dim_D V = \dim_D \operatorname{Ker} \varphi + \dim_D \operatorname{Ran} \varphi$.
3. (Fields) If $D$ is a field, linear independence and bases are those of the entry on independence and bases of modules, $V$ is finitely generated exactly when it is finite-dimensional, and $\dim_D V$ is the dimension of the entry on dimension over a field.
4. (Products of dimensions)
   - (i) Let $D'$ be a subring with $1 \in D' \subseteq D$ that is a division ring, and let $D$ be finitely generated as a left $D'$-module. Then $V$ with scalars restricted to $D'$ is finitely generated and
     $$
     \begin{aligned}
     \dim_{D'} V &= \dim_{D'} D \\
     &\quad \cdot \dim_D V.
     \end{aligned}
     $$
   - (ii) Let $k$ be a field and $D$ a finite-dimensional division algebra over $k$. A left $D$-module is finitely generated exactly when it is finite-dimensional over $k$, and $\dim_k V = \dim_k D \cdot \dim_D V$.
5. (Finite division rings) Let $D$ be a finite set. We write $|\cdot|$ for the number of elements.
   - (i) $V$ is a finite set and $|V| = |D|^{\dim_D V}$.
   - (ii) If $D'$ is a subring with $1 \in D' \subseteq D$ that is a division ring, then $D$ is a finitely generated left $D'$-module and $|D| = |D'|^{n}$, where $n = \dim_{D'} D \ge 1$. In particular, if $q = |Z(D)|$, there is an integer $n \ge 1$ with $|D| = q^n$.
:::

## 직관

체 위의 벡터공간에서 기저를 만드는 논법은 "계수가 $0$이 아니면 그것으로 나누어 그 벡터를 나머지로 적는다"는 것입니다. 이 논법에는 나눗셈만 필요하고 곱셈의 순서를 바꿀 일이 없습니다. 그래서 나눗셈환 위에서도 기저와 차원이 그대로 있습니다. 조심할 것은 스칼라를 언제나 왼쪽에 곱하는 것입니다. 오른쪽 가군은 $D^{\mathrm{op}}$ 위의 왼쪽 가군이고 $D^{\mathrm{op}}$도 나눗셈환이므로, 오른쪽에서도 같은 정리가 성립합니다. 다만 왼쪽에서 일차독립인 것과 오른쪽에서 일차독립인 것은 다른 조건일 수 있습니다.

기저의 길이가 하나로 정해지는 까닭은 길이입니다. $0$이 아닌 원소가 생성하는 $Dx$는 $D$와 동형인 단순가군이고, 기저는 $V$를 이런 단순가군의 직합으로 나눕니다. 그 개수는 조르당–횔더 정리에 의해 $V$만으로 정해집니다.

(4)와 (5)는 스칼라를 줄였을 때 차원이 어떻게 달라지는지를 말합니다. $\mathbf{H}$ 위에서 $1$차원인 것은 $\mathbb{R}$ 위에서 $4$차원입니다. 유한 나눗셈환에서는 이것이 원소의 개수에 관한 조건이 됩니다.

## 증명

:::idea
생성하는 열에서 군더더기를 하나씩 빼면 일차독립인 열이 남는다. 기저 $b_1, \dots, b_n$은 $V$를 단순가군 $Db_1, \dots, Db_n$의 내부 직합으로 나누므로 $n = \operatorname{len}_D V$이다. 나머지는 길이가 더해진다는 것에서 나온다.
:::

:::hint
$\sum_i d_ix_i = 0$이고 $d_j \ne 0$이면 왼쪽에 $d_j^{-1}$을 곱한다.
:::

:::hint
(4)의 (i)에서는 $V$를 $Db_1, \dots, Db_n$으로 나눈 다음, 각 $Db_j$를 $D'$-가군으로 본 길이를 센다.
:::

:::proof
$x \in V$가 $0$이 아니면 $dx = 0$일 때 $d = 0$이다($d \ne 0$이면 $x = d^{-1}(dx) = 0$이다). 따라서 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (6)의 (ii)에 의해 $Dx \cong D$이다. [[division-ring|나눗셈환]]의 (6)에 의해 $D$의 왼쪽 아이디얼은 $\{0\}$과 $D$뿐이므로 $Dx$는 단순가군이다.

$x_1, \dots, x_n$이 일차독립이면 모든 $x_i \ne 0$이고, $\sum_i d_ix_i = 0$이면 모든 $d_ix_i = 0$이므로 $Dx_1 + \cdots + Dx_n$은 $Dx_1, \dots, Dx_n$의 내부 직합이다. [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (3)의 (iii)에 의해
$$
\operatorname{len}_D(Dx_1 + \cdots + Dx_n) = n
$$
이다. 아래에서 이것을 "길이 세기"라 부른다.

**1의 증명.** (i) $x_1, \dots, x_m$이 $V$를 생성한다고 하자. $V$를 생성하는 부분열 가운데 길이가 가장 짧은 것 $b_1, \dots, b_n$을 잡는다([[well-ordering-principle|정렬 원리]]). $\sum_i d_ib_i = 0$이고 $d_j \ne 0$이면
$$
b_j = -\sum_{i \ne j} d_j^{-1}d_i\,b_i
$$
이므로 $b_j$를 뺀 더 짧은 부분열이 $V$를 생성하여 모순이다. 따라서 이 부분열은 기저이다.

(ii) (i)에 의해 기저가 있고, 길이가 $n$인 기저마다 길이 세기에 의해 $V$는 유한 길이이고 $\operatorname{len}_D V = n$이다.

(iii) $b_1, \dots, b_n$이 $V$의 원소의 열이면 $d \in D^n$을 $\sum_i d_ib_i$로 보내는 함수는 $D$-준동형 $D^n \to V$이다. 이것이 단사인 것은 열이 일차독립이라는 것이고, 전사인 것은 $V$를 생성한다는 것이다. 거꾸로 $\psi : D^n \to V$가 동형사상이면, $i$번째 성분이 $1$이고 나머지가 $0$인 원소 $e_i$에 대하여 $\psi(d) = \sum_i d_i\psi(e_i)$이므로 $\psi(e_1), \dots, \psi(e_n)$은 기저이다. 나머지는 (ii)이다.

(iv) $x_1, \dots, x_m$이 일차독립이면 길이 세기와 조성열 항목의 (3)의 (i), (ii)에 의해 $m \le \operatorname{len}_D V$이고, 같으면 $Dx_1 + \cdots + Dx_m = V$이다. $x_1, \dots, x_m$이 $V$를 생성하면 (i)의 부분열의 길이가 $\dim_D V$이므로 $m \ge \dim_D V$이고, 같으면 그 부분열은 전체이다.

**2의 증명.** (i) $y$의 부분열 가운데 $x_1, \dots, x_m$ 뒤에 이어 놓은 열이 $V$를 생성하는 것이 있다($y$ 전체). 그런 것 가운데 길이가 가장 짧은 $z_1, \dots, z_t$를 잡고 $\sum_i d_ix_i + \sum_j d'_jz_j = 0$이라 하자. 어떤 $d'_j \ne 0$이면 (1)의 (i)처럼 $z_j$를 뺄 수 있어 모순이다. 모든 $d'_j = 0$이면 $x$가 일차독립이므로 모든 $d_i = 0$이다.

(ii) $V$는 유한 길이이므로 조성열 항목의 (4)의 (i)과 (iii)에 의해 $W$는 유한생성이다. $W$의 기저 $x_1, \dots, x_m$을 (i)로 $V$의 기저 $x_1, \dots, x_m, z_1, \dots, z_t$로 늘리고 $W' = Dz_1 + \cdots + Dz_t$라 하자. $V = W + W'$이고, $W \cap W'$의 원소를 두 가지로 적어 빼면 일차독립에서 $0$이다. 등식은 조성열 항목의 (3)의 (i)이고 부등식은 (3)의 (ii)이다.

(iii) $\operatorname{Ran} \varphi \cong V/\operatorname{Ker} \varphi$이고 (ii)를 쓴다.

**3의 증명.** [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 정의와 같은 조건이고, 그 항목의 (9)에 의해 벡터공간의 일차독립과 기저이다. $V$가 유한생성이라는 것은 $V$를 생성하는 유한 열이 있다는 것, 곧 유한차원이라는 것이다. 체 위의 차원의 (4)와 위의 (ii)에 의해 두 차원은 기저의 길이로 같다.

**4의 증명.** (i) $b_1, \dots, b_n$이 $V$의 $D$ 위의 기저라 하자($n = \dim_D V$). $V$는 $Db_1, \dots, Db_n$의 내부 직합이고, 내부 직합이라는 것은 덧셈에만 관한 조건이므로 $D'$-가군으로도 그렇다. $D$-동형사상 $D \to Db_j$는 $D'$-동형사상이므로 $Db_j$는 $D'$ 위에서 유한생성이고 $\operatorname{len}_{D'} Db_j = \dim_{D'} D$이다. 유한생성인 부분가군의 합은 유한생성이고, 조성열 항목의 (3)의 (iii)에 의해 $\operatorname{len}_{D'} V = n \cdot \dim_{D'} D$이다.

(ii) $k \subseteq Z(D)$는 $1$을 품는 $D$의 부분환이고 체이다. $V$가 유한생성이면 (3)과 (i)에 의해 유한차원이고 등식이 성립한다. 유한차원이면 $k$ 위에서 생성하는 유한 열이 $D$ 위에서도 생성한다.

**5의 증명.** (i) (1)의 (iii)에 의해 $V \cong D^n$, $n = \dim_D V$이다. $D^n$이 유한집합이고 $|D^n| = |D|^n$인 것을 $n$에 관한 귀납법으로 보인다. $D^0$은 원소가 하나이고, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (1)의 (iv)에 의해 $D^{n+1} \cong D^n \oplus D$이며, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 곱집합의 원소의 개수는 곱이다.

(ii) $D$의 원소를 모두 늘어놓은 유한 열이 왼쪽 $D'$-가군 $D$를 생성한다. (i)을 나눗셈환 $D'$과 가군 $D$에 쓴다. $D \ne \{0\}$이므로 $n \ge 1$이다. $Z(D)$는 나눗셈환의 (3)의 (ii)에 의해 체이다.
:::

## 예시와 반례

:::example[$\mathbf{H}^2$을 여러 스칼라로 볼 때]
[[quaternion|사원수]]의 환 $\mathbf{H}$에서 $\mathbb{C}' = \{s\mathbf{1} + t\mathbf{i} : s, t \in \mathbb{R}\}$이라 하겠습니다. $\mathbf{i}^2 = -\mathbf{1}$이므로 이것은 $\mathbb{C}$와 동형인 부분환이고 체입니다. $\mathbf{H}$의 원소는 $(s\mathbf{1} + t\mathbf{i})\mathbf{1} + (u\mathbf{1} + v\mathbf{i})\mathbf{j}$로 하나씩 쓰이므로 왼쪽 $\mathbb{C}'$-가군 $\mathbf{H}$의 기저는 $\mathbf{1}, \mathbf{j}$입니다. 따라서
$$
\begin{aligned}
\dim_{\mathbf{H}} \mathbf{H}^2 &= 2, \\
\dim_{\mathbb{C}'} \mathbf{H}^2 &= 2 \cdot 2 = 4, \\
\dim_{\mathbb{R}} \mathbf{H}^2 &= 4 \cdot 2 = 8
\end{aligned}
$$
입니다.
:::

:::counterexample[왼쪽에서 일차종속이어도 오른쪽에서는 일차독립일 수 있다]
$\mathbf{H}^2$에서 $x = (\mathbf{1}, \mathbf{i})$, $y = \mathbf{j}x = (\mathbf{j}, \mathbf{j}\mathbf{i}) = (\mathbf{j}, -\mathbf{k})$라 하겠습니다. $\mathbf{j}x - y = 0$이므로 왼쪽 $\mathbf{H}$-가군에서 $x, y$는 일차종속입니다. 스칼라를 오른쪽에 곱하면 $xd = (d, \mathbf{i}d)$입니다. $xd + yd' = 0$이면 첫째 성분에서 $d = -\mathbf{j}d'$이고, 둘째 성분에서
$$
\begin{aligned}
0 &= \mathbf{i}d - \mathbf{k}d' = -\mathbf{i}\mathbf{j}d' - \mathbf{k}d' \\
&= -2\mathbf{k}d'
\end{aligned}
$$
이므로 $d' = 0$, $d = 0$입니다. 오른쪽 $\mathbf{H}$-가군 $\mathbf{H}^2$에서는 $x, y$가 일차독립입니다.
:::

:::counterexample[나눗셈환이 아니면 생성하는 열에서 기저를 고르지 못할 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Z}$는 $2, 3$으로 생성됩니다. $3 - 2 = 1$이기 때문입니다. 그러나 $3 \cdot 2 - 2 \cdot 3 = 0$이므로 $2, 3$은 일차독립이 아니고, $2$나 $3$ 하나로는 $\mathbb{Z}$가 생성되지 않습니다. 이 열에는 기저인 부분열이 없습니다. $2$로 나눌 수 없어서 (1)의 (i)의 논법이 막힙니다.
:::

## 확인 질문

:::check[원소가 $6$개인 나눗셈환이 있는가?]
없습니다. $D$가 그런 환이면 덧셈군 $(D, +)$의 위수가 $6$이므로 $6 \cdot 1 = 0$, 곧 $(2 \cdot 1)(3 \cdot 1) = 0$입니다. 나눗셈환에는 영인자가 없으므로 $2 \cdot 1 = 0$이거나 $3 \cdot 1 = 0$입니다. 앞의 경우 $\{0, 1\}$이, 뒤의 경우 $\{0, 1, 2 \cdot 1\}$이 $D$의 부분환이고 체입니다. (5)의 (ii)에 의해 $6$은 $2$의 거듭제곱이거나 $3$의 거듭제곱이어야 하는데 둘 다 아닙니다.
:::

:::check[왼쪽 $D$-가군 $V$에서 $\dim_D V = 1$이면 $V$는 단순가군인가?]
그렇습니다. (1)의 (ii)에 의해 길이가 $1$이고, 길이가 $1$인 가군은 단순가군입니다. 거꾸로 단순 왼쪽 $D$-가군은 $0$이 아닌 원소 하나로 생성되므로 $D$와 동형이고 $1$차원입니다.
:::
