---
title: 콕세터 군의 기약 성분
title_en: Irreducible Components of a Coxeter Group
aliases: [콕세터 군의 직곱 분해, 콕세터 계의 직곱, 콕세터 그래프의 연결 성분, irreducible components of a Coxeter group, direct product of Coxeter systems, reducible Coxeter group]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 그래프의 연결 성분마다 표준 매개 부분군이 하나씩 있고, 콕세터 군은 그 부분군들의 직곱이다. 길이는 성분마다의 길이의 합이고 근도 성분마다 나뉜다. 거꾸로 두 콕세터 군의 직곱은 두 그래프를 나란히 놓은 콕세터 군이다."
requires: [coxeter-graph, standard-parabolic-subgroup, minimal-coset-representatives, length-and-positive-roots, root-system-of-a-coxeter-group, geometric-form-of-a-coxeter-matrix, coxeter-matrix-and-coxeter-group, coxeter-system, components-of-a-graph, subgroup-generated-by-a-subset, subgroup, external-direct-product, finite-direct-product, internal-direct-product, group-isomorphism, injective-surjective-bijective, finite-set, mathematical-induction]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1.11 첫 문단, p.15"
    checked: original
    note: "출처는 콕세터 군이 그래프의 연결 성분에 대응하는 기약 콕세터 군들의 곱이라는 것을 증명 없이 'It is easy to see' 라고 적는다. (2)가 이것이다."
  - ref: geck-malle-reflection-groups
    loc: "2.5, p.12"
    checked: original
    note: "출처는 번호의 집합을 서로 교환하는 두 부분으로 나눌 수 있으면 군이 두 군의 직곱과 동형이라고 증명 없이 적는다. (1)이 이것에 길이를 더한 것이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1 Coxeter Systems, p.13"
    checked: original
    note: "서로 교환하는 두 부분으로 생성원이 나뉘면 군이 두 부분이 생성하는 군의 직곱이라는 것과, 기약인 인자가 도형의 연결 성분에 대응한다는 것을 증명 없이 적는다. (1)과 (2)가 이것이다."
  - ref: singla-finite-coxeter-groups
    loc: "1.4절, p.6"
    checked: original
    note: "그래프가 연결되어 있지 않으면 군이 두 콕세터 군의 직곱과 동형이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 그래프 $\Gamma_M$, 그 부분, 기약은 [[coxeter-graph|콕세터 그래프]], 연결 성분은 [[components-of-a-graph|그래프의 연결 성분]]의 것이다. $W_I$, $M_I$, $V_I$, $\Phi_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]], 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], $\Phi$와 $wv$는 [[root-system-of-a-coxeter-group|콕세터 군의 근]], $V$, $\alpha_i$, $B$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 것이다. 두 군의 직곱 $\times$는 [[external-direct-product|두 군의 직곱]], $\prod$는 [[finite-direct-product|여러 군의 직곱]], 내부 직곱은 [[internal-direct-product|내부 직곱]]의 것이다. $n \ge 1$은 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 [[coxeter-system|콕세터 계]]이다.

다음이 성립한다.

1. (둘로 나누기) $\{1, \dots, n\} = I \cup K$, $I \cap K = \emptyset$이고 모든 $i \in I$, $j \in K$에서 $m(i, j) = 2$라 하자. $I$나 $K$가 공집합이어도 된다. $W$는 $W_I$와 $W_K$의 내부 직곱이다. 곧 모든 $w \in W$는 $w = xy$, $x \in W_I$, $y \in W_K$로 한 가지로만 쓸 수 있고 $xy = yx$이다. 이때 $\operatorname{len}(w) = \operatorname{len}(x) + \operatorname{len}(y)$이다. $v \in V_K$이면 $xv = v$이고, $v \in V_I$, $v' \in V_K$이면 $B(v, v') = 0$이다.
2. (**기약 성분**) $\Gamma_M$의 서로 다른 연결 성분을 모두 늘어놓은 열을 $C_1, \dots, C_r$이라 하자. 콕세터 계 $W_{C_1}, \dots, W_{C_r}$은 모두 기약이고, $k$번째 성분이 $w_k$인 원소를 $w_1 \cdots w_r$로 보내는 함수
   $$
   \prod_{k=1}^{r} W_{C_k} \to W
   $$
   는 동형사상이며
   $$
   \begin{aligned}
   &\operatorname{len}(w_1 \cdots w_r) \\
   &\quad = \operatorname{len}(w_1) + \cdots + \operatorname{len}(w_r)
   \end{aligned}
   $$
   이다. $W_{C_1}, \dots, W_{C_r}$을 $W$의 **기약 성분**(irreducible component)이라 한다.
3. (근) (2)에서 $\Phi = \Phi_{C_1} \cup \cdots \cup \Phi_{C_r}$이고, $k \ne l$이면 $\Phi_{C_k} \cap \Phi_{C_l} = \emptyset$이다. $v \in V_{C_k}$이면 $w_1 \cdots w_rv = w_kv$이다. $k \ne l$이고 $v \in V_{C_k}$, $v' \in V_{C_l}$이면 $B(v, v') = 0$이다.
4. (유한성) $W$가 유한군인 것은 정확히 모든 기약 성분이 유한군일 때이고, 그때 $|W| = |W_{C_1}| \cdots |W_{C_r}|$이다.
5. (**직곱은 콕세터 계**) $(W'; s'_1, \dots, s'_p)$와 $(W''; s''_1, \dots, s''_q)$가 각각 콕세터 행렬 $M'$, $M''$의 콕세터 계라 하자($p, q \ge 0$). 그러면
   $$
   \begin{aligned}
   (W' \times W'';\ &(s'_1, 1), \dots, (s'_p, 1), \\
   &(1, s''_1), \dots, (1, s''_q))
   \end{aligned}
   $$
   는 콕세터 계이다. 그 콕세터 행렬 $L$은 처음 $p$개의 번호끼리는 $M'$, 나머지 $q$개의 번호끼리는 $M''$과 같고, 처음 $p$개와 나머지 $q$개 사이의 성분은 모두 $2$이다.
:::

:::english
The Coxeter graph $\Gamma_M$, its parts, irreducibility, connected components, $W_I$, $M_I$, $V_I$, $\Phi_I$, the length $\operatorname{len}$, $\Phi$, $wv$, $V$, $\alpha_i$, $B$, the direct product $\times$ of two groups, the direct product $\prod$ of several groups and internal direct products are as in their entries. $n \ge 1$ is an integer and $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ of size $n$.

The following hold.

(1) (Splitting in two) Let $\{1, \dots, n\} = I \cup K$ with $I \cap K = \emptyset$ and $m(i, j) = 2$ for all $i \in I$, $j \in K$. $I$ or $K$ may be empty. Then $W$ is the internal direct product of $W_I$ and $W_K$. That is, every $w \in W$ can be written in exactly one way as $w = xy$ with $x \in W_I$ and $y \in W_K$, and $xy = yx$. Moreover $\operatorname{len}(w) = \operatorname{len}(x) + \operatorname{len}(y)$. If $v \in V_K$ then $xv = v$, and if $v \in V_I$ and $v' \in V_K$ then $B(v, v') = 0$.

(2) (**Irreducible components**) Let $C_1, \dots, C_r$ be a list of all the distinct connected components of $\Gamma_M$. The Coxeter systems $W_{C_1}, \dots, W_{C_r}$ are irreducible, the map $\prod_{k=1}^{r} W_{C_k} \to W$ sending the element with $k$-th component $w_k$ to $w_1 \cdots w_r$ is an isomorphism, and $\operatorname{len}(w_1 \cdots w_r) = \operatorname{len}(w_1) + \cdots + \operatorname{len}(w_r)$. The groups $W_{C_1}, \dots, W_{C_r}$ are the **irreducible components** of $W$.

(3) (Roots) In (2), $\Phi = \Phi_{C_1} \cup \cdots \cup \Phi_{C_r}$, and $\Phi_{C_k} \cap \Phi_{C_l} = \emptyset$ for $k \ne l$. If $v \in V_{C_k}$ then $w_1 \cdots w_rv = w_kv$. If $k \ne l$, $v \in V_{C_k}$ and $v' \in V_{C_l}$ then $B(v, v') = 0$.

(4) (Finiteness) $W$ is a finite group if and only if all its irreducible components are finite groups, and then $|W| = |W_{C_1}| \cdots |W_{C_r}|$.

(5) (**A direct product is a Coxeter system**) Let $(W'; s'_1, \dots, s'_p)$ and $(W''; s''_1, \dots, s''_q)$ be Coxeter systems of Coxeter matrices $M'$ and $M''$, with $p, q \ge 0$. Then $(W' \times W''; (s'_1, 1), \dots, (s'_p, 1), (1, s''_1), \dots, (1, s''_q))$ is a Coxeter system. Its Coxeter matrix $L$ agrees with $M'$ among the first $p$ indices and with $M''$ among the last $q$ indices, and all its entries between the first $p$ and the last $q$ indices are $2$.
:::

## 직관

만화경 두 개를 멀리 떨어뜨려 놓고 따로 돌린다고 합시다. 한쪽에서 하는 일은 다른 쪽에 아무 영향을 주지 않습니다. 두 만화경의 상태를 함께 적으면 순서쌍이고, 둘을 합친 대칭군은 두 군의 직곱입니다.

콕세터 그래프는 이런 분리를 눈에 보이게 합니다. 변으로 이어지지 않은 두 생성원은 교환합니다. 그래프가 여러 조각으로 떨어져 있으면 조각이 다른 생성원끼리는 언제나 순서를 바꿀 수 있으므로, 낱말의 글자를 조각별로 모아 다시 적을 수 있습니다. 모으는 동안 글자를 지우거나 더하지 않으니 길이도 조각별 길이의 합입니다.

그래서 콕세터 군에 관한 물음의 많은 것은 그래프가 연결된 경우만 풀면 됩니다. 유한한지, 원소가 몇 개인지, 근이 몇 개인지가 모두 그렇습니다.

## 증명

:::idea
둘로 나누는 (1)이 핵심이고, 나머지는 그것을 되풀이한 것입니다. (1)에서 길이가 더해지는 것은 $x \in W_I$가 $V_K$의 벡터를 움직이지 않아서 $W_K$에 대한 가장 짧은 대표이기 때문입니다. (5)는 콕세터 계의 보편 성질을 확인합니다.
:::

:::hint
$m(i, j) = 2$이면 $B(\alpha_i, \alpha_j) = 0$입니다. $x \in W_I$와 $j \in K$에서 $x\alpha_j$는 무엇인가요?
:::

:::hint
(5)에서 $M'$과 $M''$의 관계를 지키는 원소들로 준동형 둘을 만든 뒤, 두 상의 원소가 서로 교환한다는 것을 쓰세요.
:::

:::proof
먼저 다음을 보인다. $(*)$ $S$와 $S'$이 군 $G$의 부분집합이고 모든 $g \in S$, $h \in S'$에서 $gh = hg$이면, 모든 $x \in \langle S \rangle$, $y \in \langle S' \rangle$에서 $xy = yx$이다. $h \in S'$을 고정하면 $h$와 교환하는 원소 전체는 $S$를 포함하는 부분군이므로 $\langle S \rangle$를 포함한다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)). 이번에는 $x \in \langle S \rangle$를 고정하면 $x$와 교환하는 원소 전체는 $S'$을 포함하는 부분군이므로 $\langle S' \rangle$을 포함한다.

**(1)** $i \in I$, $j \in K$이면 콕세터 그래프의 (3)의 (i)에 의해 $s_is_j = s_js_i$이므로(이 쌍은 변이 아니다) $(*)$에 의해 $W_I$의 원소와 $W_K$의 원소는 교환한다. $W$의 원소는 $s_1, \dots, s_n$ 몇 개의 곱이므로 $I$의 글자를 앞으로 모으면 $w = xy$, $x \in W_I$, $y \in W_K$로 쓸 수 있다. 표준 매개 부분군의 (3)에 의해 $W_I \cap W_K = W_\emptyset = \{1\}$이다. 따라서 $W$는 $W_I$와 $W_K$의 내부 직곱이고, 쓰는 방법은 하나이다(내부 직곱의 (3)).

$i \in I$, $j \in K$이면 $B(\alpha_i, \alpha_j) = 0$이고(콕세터 행렬의 쌍선형 형식과 기하 표현의 (1)) $B$가 쌍선형이므로 $V_I$의 벡터와 $V_K$의 벡터의 $B$의 값은 $0$이다. $v \in V_K$, $i \in I$이면 $s_iv = v - 2B(\alpha_i, v)\alpha_i = v$이고, $x \in W_I$는 이런 $s_i$ 몇 개의 곱이므로 $xv = v$이다. 특히 $j \in K$이면 $x\alpha_j = \alpha_j \in \Phi^+$이므로 [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 (1)에 의해 $x \in W^K$이고, 같은 항목의 (2)에 의해 $\operatorname{len}(xy) = \operatorname{len}(x) + \operatorname{len}(y)$이다.

**(2)** $\Gamma_{M_{C_k}}$는, $C_k$의 원소를 커지는 순서로 놓고 매긴 번호를 원래의 번호로 바꾸면, $C_k$ 위의 $\Gamma_M$의 부분이다. 그래프의 연결 성분의 (4)의 (ii)에 의해 이것은 연결되어 있으므로 $W_{C_k}$는 기약이다.

나머지는 $r$에 대한 귀납법으로 보인다. $r = 1$이면 $C_1 = \{1, \dots, n\}$이므로 성립한다([[finite-direct-product|여러 군의 직곱]]의 (2)). $r \ge 2$이고 연결 성분이 $r - 1$개인 모든 콕세터 행렬에서 성립한다고 하자. $K = C_r$이고 $I$는 나머지 연결 성분의 합집합이라 하면 $\{1, \dots, n\}$은 $I$와 $K$로 나뉘고, 변의 두 끝은 한 연결 성분에 속하므로(그래프의 연결 성분의 (3)의 (ii)) $i \in I$, $j \in K$이면 $m(i, j) = 2$이다. $I$ 위의 부분의 연결 성분은 $C_1, \dots, C_{r-1}$이다. 각 $C_k$는 그 안에서도 이어져 있고 이웃으로 닫혀 있기 때문이다(그래프의 연결 성분의 (4)). $(W_I; \dots)$는 $M_I$의 콕세터 계이고 그 길이는 $\operatorname{len}$과 같으며(표준 매개 부분군의 (1), (2)), $C_k \subseteq I$의 표준 매개 부분군은 $W_I$에서 만들어도 $W_{C_k}$이다. 귀납 가정에 의해 $W_I$에서 동형사상과 길이의 식이 성립하고, (1)과 내부 직곱의 (2)에 의해 $(x, y)$를 $xy$로 보내는 $W_I \times W_{C_r} \to W$는 동형사상이며 $\operatorname{len}(xy) = \operatorname{len}(x) + \operatorname{len}(y)$이다. 여러 군의 직곱의 (3)과 두 군의 직곱의 (6)으로 이 둘을 이으면 $r$에서도 성립한다.

**(3)** $k \ne l$이면 $C_k$와 나머지 연결 성분의 합집합에 (1)을 쓴다. $V_{C_k}$의 벡터와 $V_{C_l}$의 벡터의 $B$의 값은 $0$이고, $v \in V_{C_k}$, $l \ne k$이면 $w_lv = v$이다. $w_kv \in V_{C_k}$이므로(표준 매개 부분군의 (4)) $w_1 \cdots w_rv = w_kv$이다. $\beta \in \Phi$이면 $\beta = w\alpha_i$이고, $i \in C_k$, $w = w_1 \cdots w_r$이라 하면 $\beta = w_k\alpha_i \in \Phi_{C_k}$이다. $\Phi_{C_k} \subseteq V_{C_k}$이고 $k \ne l$이면 $V_{C_k} \cap V_{C_l} = \{0\}$이며 $0$은 근이 아니므로 $\Phi_{C_k} \cap \Phi_{C_l} = \emptyset$이다.

**(4)** $W_{C_k} \subseteq W$이므로 $W$가 유한군이면 기약 성분도 모두 유한군이다. 거꾸로와 원소의 개수는 (2)와 여러 군의 직곱의 (5)이다.

**(5)** $L$은 콕세터 행렬이다. $g_i = (s'_i, 1)$($1 \le i \le p$), $g_{p+j} = (1, s''_j)$($1 \le j \le q$)라 하자. 콕세터 계의 (1)의 (다)를 확인한다. $W'$과 $W''$의 관계는 성분마다 성립하고 $g_ig_{p+j} = g_{p+j}g_i$이므로 $(g_ig_{p+j})^2 = 1$이다. 따라서 이 열은 $L$의 관계를 지킨다. $(a, b) = (a, 1)(1, b)$이므로 이 열은 $W' \times W''$을 생성한다. 이제 군 $G$의 열 $h_1, \dots, h_{p+q}$가 $L$의 관계를 지킨다고 하자. 콕세터 계의 (2)에 의해 $f'(s'_i) = h_i$인 준동형 $f' : W' \to G$와 $f''(s''_j) = h_{p+j}$인 준동형 $f'' : W'' \to G$가 있다. $i \le p < p + j$이면 $h_i^2 = h_{p+j}^2 = (h_ih_{p+j})^2 = 1$에서 $h_ih_{p+j} = h_{p+j}h_i$이므로 $(*)$에 의해 $f'$의 상의 원소와 $f''$의 상의 원소는 교환한다. 그러므로 $f(a, b) = f'(a)f''(b)$로 둔 함수 $f : W' \times W'' \to G$는
$$
\begin{aligned}
&f(a, b)f(a_1, b_1) \\
&\quad = f'(a)f''(b)f'(a_1)f''(b_1) \\
&\quad = f'(aa_1)f''(bb_1)
\end{aligned}
$$
을 만족하는 준동형이고, 모든 $i \le p$에서 $f(g_i) = h_i$, 모든 $j \le q$에서 $f(g_{p+j}) = h_{p+j}$이다.
:::

## 예시와 반례

:::example[변이 하나도 없는 그래프]
$i \ne j$인 모든 $i$, $j$에서 $m(i, j) = 2$이면 연결 성분은 $\{1\}, \dots, \{n\}$이고 $W$는 원소가 둘인 군 $n$개의 직곱입니다. 원소는 $2^n$개이고, 원소의 길이는 그 원소를 만드는 데 쓰인 생성원의 수입니다. 근은 $\alpha_1, \dots, \alpha_n$과 $-\alpha_1, \dots, -\alpha_n$뿐입니다.
:::

:::example[밑면이 정사각형인 각기둥]
높이가 밑면의 변과 다른 정사각기둥의 대칭군은 밑면을 자기 자신으로 보내는 $8$개의 변환과 위아래를 바꾸는 반사로 만들어집니다. $n = 3$, $m(1, 2) = 4$, $m(1, 3) = m(2, 3) = 2$인 콕세터 군이고, 연결 성분은 $\{1, 2\}$와 $\{3\}$입니다. 원소는 $8 \cdot 2 = 16$개, 양근은 $4 + 1 = 5$개입니다.
:::

:::counterexample[이어진 그래프를 억지로 나누면]
(1)에서 $m(i, j) = 2$라는 조건을 뺄 수 없습니다. $m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$이고 $I = \{1, 3\}$, $K = \{2\}$라 합시다. $W_I$의 원소는 $4$개, $W_K$의 원소는 $2$개인데 $W$의 원소는 $24$개입니다. $s_2s_1$은 $xy$($x \in W_I$, $y \in W_K$) 꼴로 쓸 수 없습니다.
:::

## 확인 질문

:::check[$W$가 유한군이면 $W$의 가장 긴 원소는 기약 성분의 가장 긴 원소와 어떤 관계인가?]
기약 성분의 가장 긴 원소들의 곱입니다. (2)에 의해 길이는 성분마다의 길이의 합이므로, 각 성분에서 가장 긴 원소를 고를 때 합이 가장 큽니다.
:::

:::check[두 기약 성분의 원소를 섞어 만든 반사가 있는가?]
없습니다. (3)에 의해 근은 모두 어느 한 $\Phi_{C_k}$에 속합니다. $\beta = w_k\alpha_i$($w_k \in W_{C_k}$, $i \in C_k$)이면 $s_\beta = w_ks_iw_k^{-1}$이므로 반사는 모두 어느 한 기약 성분에 속합니다.
:::
