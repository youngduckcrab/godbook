---
title: 벡터공간의 텐서곱
title_en: Tensor Product of Vector Spaces
aliases: [텐서곱, 순수 텐서, tensor product, pure tensor, tensor product of vector spaces]
kind: definition
field: linear-algebra
msc: ["15A69"]
level: undergrad
summary: 체 F 위의 유한차원 벡터공간 V, W 의 텐서곱 V ⊗ W 는 V^∨ × W^∨ 위의 쌍선형 범함수 전체이고, v ⊗ w 는 (f, g) 를 f(v)g(w) 로 보내는 쌍선형 범함수이다. (v, w) 에서 v ⊗ w 로 가는 사상은 쌍선형이고, V 와 W 의 기저 b_i, c_j 에 대하여 b_i ⊗ c_j 전체가 V ⊗ W 의 기저이며 B 의 계수는 B(b_i^∨, c_j^∨) 이다. 그래서 dim V ⊗ W = dim V · dim W 이다. v ⊗ w 꼴의 원소(순수 텐서)는 v 나 w 가 영벡터일 때만 0 이고, 두 공간의 차원이 모두 2 이상이면 순수 텐서가 아닌 원소가 있다.
requires: [set, function, cartesian-product, field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, dual-space, bilinear-map-over-a-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 5절 Multilinear functions. Tensors, 5.2 Tensor Products 의 Definition(p.241), Remark 5.3 과 그 뒤 두 Remark(p.242), Exercises 5.1–5.2(p.246)"
    checked: original
    note: "출처의 Definition 은 텐서곱 V₁ ⊗ … ⊗ V_p 를 '간단히 다중선형 범함수의 집합 L(V₁′, …, V_p′; F)' 로 정의하고(V_k′ 는 V_k 의 쌍대공간), Remark 5.3 은 벡터 v_k ∈ V_k 를 V_k′ 위의 선형 범함수로 보아 v₁ ⊗ … ⊗ v_p 를 범함수의 곱 (5.1)로 정한다고 쓴다. 이 항목의 정의는 이것의 p = 2 인 경우이고, 'v 를 V^∨ 위의 범함수로 본다'를 이중 쌍대 사상 η_V(v) 로 적었다. 출처 8장은 모든 공간을 유한차원으로 둔다. Remark 5.3 은 Proposition 5.2 에서 기저 b_{j₁} ⊗ … ⊗ b_{j_p} 를 얻는데, 이 항목의 (2)가 그 p = 2 인 경우이다. Proposition 5.2 를 V′ 의 쌍대기저에 쓰려면 그 쌍대기저의 쌍대가 b₁, …, b_n 이라는 것이 필요한데, 출처는 이것을 1.3절 Definition 1.4 뒤 문단(p.221)에 적는다. 이 항목의 증명은 그것을 이중 쌍대 사상으로 적은 쌍대공간 항목의 (5)의 (iii)을 쓴다. 그 뒤의 Remark 는 v₁ ⊗ … ⊗ v_p 가 각 변수에 대해 선형이라 하고 증명을 Exercise 5.1 로 남긴다. 이 항목의 (1)이 p = 2 인 경우이다. 다음 Remark 와 Exercise 5.2 는 순수 텐서의 집합이 텐서곱보다 '진짜로 작다(strictly less)' 고 하며, 반례 '두 순수 텐서의 합은 순수 텐서가 아닐 수 있다' 가 p = 2 이고 두 공간의 차원이 2 이상일 때 이것을 보인다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, Definition 1.48 과 그 뒤 문단(p.17), Problem 1.49 (b)(p.18)"
    checked: original
    note: "출처 Definition 1.48 은 텐서곱을 기호 v ⊗ w 를 기저로 하는 공간을 쌍선형 관계로 생성한 부분공간으로 나눈 몫공간으로 정의한다. 벡터공간을 부분공간으로 나눈 몫은 앞 강의의 몫가군 항목의 (7)의 (i)에 있지만, 이 항목은 그것을 쓰지 않고 Treil 의 정의를 따른다. 출처는 v ⊗ w 꼴의 원소를 'pure tensors' 라 부르고 '일반적으로 V ⊗ W 에는 순수 텐서가 아닌 원소가 있다' 고 적는다. 이 항목의 이름 '순수 텐서' 와 반례 '두 순수 텐서의 합은 순수 텐서가 아닐 수 있다' 가 이것이다. Problem 1.49 (b)는 v_i ⊗ w_j 가 V ⊗ W 의 기저임을 보이라고 한다. 이 항목의 (2)의 (iii)이 같은 주장이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations(p.33–34)"
    checked: original
    note: "출처는 텐서곱을 보편 성질로 말한 뒤 자유 벡터공간의 몫으로 만들고, 'a more practical way' 로 V ⊗ V′ 를 유한 합 Σ v_i ⊗ v_i′ 의 집합으로 쓰고 그 계산 규칙을 적는다. 이어 e_i ⊗ e′_j 가 기저이고 차원이 nm 이라 하고(이 항목의 (2)), 'Elements of V ⊗ V′ are not exactly of kind v ⊗ v′ but they are supposed to be a finite sum of these ones' 라고 경고한다(이 항목의 (3)과 반례 '두 순수 텐서의 합은 순수 텐서가 아닐 수 있다'). 출처는 이 기저 주장을 증명하지 않는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2027-01-02
---

:::statement
$F$는 [[field|체]]이고 $V$, $W$는 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. 영벡터, 벡터의 열, 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]], $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 쌍대공간 $V^\vee$, 쌍대기저 $b_i^\vee$, 이중 쌍대 사상 $\eta_V$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이고, 쌍선형사상, 쌍선형 범함수와 그 연산은 [[bilinear-map-over-a-field|쌍선형사상]]의 것이다. 함수의 공간 $F^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이다.

**텐서곱.** $V^\vee \times W^\vee$ 위의 쌍선형 범함수 전체를 $V$와 $W$의 **텐서곱**(tensor product)이라 하고 $V \otimes W$로 쓴다. [[bilinear-map-over-a-field|쌍선형사상]]의 (1)에 의해 $V \otimes W$는 값마다의 덧셈과 스칼라배로 $F$ 위의 벡터공간이고, 그 영벡터 $0$은 모든 값이 $0$인 함수이다. 이 항목에서는 유한차원 벡터공간의 텐서곱만 다루고, 가환환 위의 가군의 텐서곱은 '가군의 텐서곱' 항목에서 따로 정의한다.

**순수 텐서.** $v \in V$, $w \in W$이면 $(f, g) \in V^\vee \times W^\vee$에서의 값이 $f(v)\,g(w)$인 쌍선형 범함수를 $v \otimes w$로 쓴다. 곧
$$
(v \otimes w)(f, g) = f(v)\,g(w)
$$
이다. 이것이 쌍선형인 것은 [[bilinear-map-over-a-field|쌍선형사상]]의 (5)를 $\eta_V(v) \in V^{\vee\vee}$와 $\eta_W(w) \in W^{\vee\vee}$에 쓴 것이다($\eta_V(v)(f) = f(v)$, $\eta_W(w)(g) = g(w)$). 그래서 $v \otimes w \in V \otimes W$이다. $v \otimes w$ 꼴, 곧 어떤 $v \in V$, $w \in W$로 $v \otimes w$로 쓰이는 $V \otimes W$의 원소를 **순수 텐서**(pure tensor)라 한다. 기호 $\otimes$는 덧셈보다 먼저 계산한다. 곧 $v \otimes w + v' \otimes w'$은 $(v \otimes w) + (v' \otimes w')$이다.

다음이 성립한다. 아래에서 $n = \dim_F V$, $m = \dim_F W$이고, $b_1, \dots, b_n$은 $V$의 기저, $c_1, \dots, c_m$은 $W$의 기저이며, $X = \{1, \dots, n\} \times \{1, \dots, m\}$이다.

1. (쌍선형) $(v, w)$에서의 값이 $v \otimes w$인 함수 $V \times W \to V \otimes W$는 쌍선형사상이다. 곧 모든 $v, v' \in V$, $w, w' \in W$, $\alpha \in F$에서
   $$
   \begin{aligned}
   (v + v') \otimes w &= v \otimes w + v' \otimes w, \\
   (\alpha v) \otimes w &= \alpha(v \otimes w), \\
   v \otimes (w + w') &= v \otimes w + v \otimes w', \\
   v \otimes (\alpha w) &= \alpha(v \otimes w)
   \end{aligned}
   $$
   이다. 따라서 $0_V \otimes w = 0 = v \otimes 0_W$이고, 스칼라의 열 $\alpha_1, \dots, \alpha_p$, $\gamma_1, \dots, \gamma_q$와 벡터의 열 $v_1, \dots, v_p$, $w_1, \dots, w_q$에 대하여
   $$
   \begin{aligned}
   &\Bigl(\sum_{i=1}^{p} \alpha_i v_i\Bigr) \otimes \Bigl(\sum_{j=1}^{q} \gamma_j w_j\Bigr) \\
   &\quad = \sum_{i=1}^{p} \sum_{j=1}^{q} \alpha_i\gamma_j\, (v_i \otimes w_j)
   \end{aligned}
   $$
   이다.
2. (기저와 계수)
   - (i) 모든 $B \in V \otimes W$에서
     $$
     \begin{aligned}
     B &= \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee) \\
     &\qquad (b_i \otimes c_j)
     \end{aligned}
     $$
     이다.
   - (ii) (계수는 하나로 정해진다) $a$가 $X$에서 $F$로의 함수이고 그 $(i, j)$에서의 값을 $a_{i,j}$로 쓸 때 $B = \sum_{i=1}^{n} \sum_{j=1}^{m} a_{i,j}\, (b_i \otimes c_j)$이면, 모든 $(i, j) \in X$에서 $a_{i,j} = B(b_i^\vee, c_j^\vee)$이다.
   - (iii) $B$에서의 값이 "$(i, j) \in X$에서의 값이 $B(b_i^\vee, c_j^\vee)$인 함수"인 사상은 $V \otimes W$에서 $F^X$로의 동형사상이고 $b_i \otimes c_j$를 $e_{(i,j)}$로 보낸다. $h : \{1, \dots, nm\} \to X$가 나열이면, $k$번째 항이 $h(k) = (i, j)$일 때의 $b_i \otimes c_j$인 길이 $nm$인 열은 $V \otimes W$의 기저이고, 이 기저에 관한 $B \in V \otimes W$의 좌표의 $k$번째 항은 $h(k) = (i, j)$일 때 $B(b_i^\vee, c_j^\vee)$이다.
   - (iv) $V \otimes W$는 유한차원이고 $\dim_F (V \otimes W) = \dim_F V \cdot \dim_F W$이다. 특히 $V = \{0_V\}$이거나 $W = \{0_W\}$이면 $V \otimes W = \{0\}$이다.
3. (순수 텐서의 합) 모든 $B \in V \otimes W$에서, $w_i = \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee)\, c_j$로 두면
   $$
   B = \sum_{i=1}^{n} b_i \otimes w_i
   $$
   이다. 따라서 $V \otimes W$의 모든 원소는 순수 텐서 유한 개의 합이고, $\dim_F V = 1$이면 $V \otimes W$의 모든 원소는 순수 텐서이다.
4. (순수 텐서의 계수와 영) $v \in V$, $w \in W$이면 모든 $(i, j) \in X$에서 $(v \otimes w)(b_i^\vee, c_j^\vee) = b_i^\vee(v)\, c_j^\vee(w)$이다. 곧 $v \otimes w$의 (2)의 계수는 두 좌표의 곱이다. 또 $v \otimes w = 0$인 것은 정확히 $v = 0_V$이거나 $w = 0_W$일 때이다.
:::

:::english
Let $F$ be a field and let $V$, $W$ be finite-dimensional vector spaces over $F$.

**Tensor product.** The set of all bilinear functionals on $V^\vee \times W^\vee$ is called the **tensor product** of $V$ and $W$ and written $V \otimes W$. By (1) of the entry on bilinear maps, $V \otimes W$ is a vector space over $F$ with pointwise addition and scalar multiplication; its zero vector $0$ is the function all of whose values are $0$. This entry treats only tensor products of finite-dimensional vector spaces; the tensor product of modules over a commutative ring is defined separately in the entry "Tensor Product of Modules".

**Pure tensors.** For $v \in V$ and $w \in W$, write $v \otimes w$ for the bilinear functional whose value at $(f, g) \in V^\vee \times W^\vee$ is $f(v)\,g(w)$:
$$
(v \otimes w)(f, g) = f(v)\,g(w).
$$
It is bilinear by (5) of the entry on bilinear maps applied to $\eta_V(v) \in V^{\vee\vee}$ and $\eta_W(w) \in W^{\vee\vee}$, so $v \otimes w \in V \otimes W$. An element of $V \otimes W$ that can be written as $v \otimes w$ for some $v \in V$, $w \in W$ is called a **pure tensor**. The symbol $\otimes$ binds more tightly than addition.

The following hold. Below, $n = \dim_F V$, $m = \dim_F W$, $b_1, \dots, b_n$ is a basis of $V$, $c_1, \dots, c_m$ is a basis of $W$, and $X = \{1, \dots, n\} \times \{1, \dots, m\}$.

1. (Bilinearity) The function $V \times W \to V \otimes W$ whose value at $(v, w)$ is $v \otimes w$ is bilinear: for all $v, v' \in V$, $w, w' \in W$ and $\alpha \in F$,
   $$
   \begin{aligned}
   (v + v') \otimes w &= v \otimes w + v' \otimes w, \\
   (\alpha v) \otimes w &= \alpha(v \otimes w), \\
   v \otimes (w + w') &= v \otimes w + v \otimes w', \\
   v \otimes (\alpha w) &= \alpha(v \otimes w).
   \end{aligned}
   $$
   Hence $0_V \otimes w = 0 = v \otimes 0_W$, and for sequences of scalars $\alpha_1, \dots, \alpha_p$, $\gamma_1, \dots, \gamma_q$ and sequences of vectors $v_1, \dots, v_p$, $w_1, \dots, w_q$,
   $$
   \begin{aligned}
   &\Bigl(\sum_{i=1}^{p} \alpha_i v_i\Bigr) \otimes \Bigl(\sum_{j=1}^{q} \gamma_j w_j\Bigr) \\
   &\quad = \sum_{i=1}^{p} \sum_{j=1}^{q} \alpha_i\gamma_j\, (v_i \otimes w_j).
   \end{aligned}
   $$
2. (Basis and coefficients)
   - (i) For every $B \in V \otimes W$,
     $$
     \begin{aligned}
     B &= \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee) \\
     &\qquad (b_i \otimes c_j).
     \end{aligned}
     $$
   - (ii) (Uniqueness of coefficients) If $a$ is a function from $X$ to $F$ whose value at $(i, j)$ is written $a_{i,j}$ and $B = \sum_{i=1}^{n} \sum_{j=1}^{m} a_{i,j}\, (b_i \otimes c_j)$, then $a_{i,j} = B(b_i^\vee, c_j^\vee)$ for all $(i, j) \in X$.
   - (iii) The map whose value at $B$ is "the function whose value at $(i, j) \in X$ is $B(b_i^\vee, c_j^\vee)$" is an isomorphism from $V \otimes W$ onto $F^X$ sending $b_i \otimes c_j$ to $e_{(i,j)}$. If $h : \{1, \dots, nm\} \to X$ is an enumeration, the sequence of length $nm$ whose $k$-th term is $b_i \otimes c_j$ for $h(k) = (i, j)$ is a basis of $V \otimes W$, and the $k$-th coordinate of $B \in V \otimes W$ with respect to this basis is $B(b_i^\vee, c_j^\vee)$, where $h(k) = (i, j)$.
   - (iv) $V \otimes W$ is finite-dimensional and $\dim_F (V \otimes W) = \dim_F V \cdot \dim_F W$. In particular, if $V = \{0_V\}$ or $W = \{0_W\}$, then $V \otimes W = \{0\}$.
3. (Sums of pure tensors) For every $B \in V \otimes W$, putting $w_i = \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee)\, c_j$,
   $$
   B = \sum_{i=1}^{n} b_i \otimes w_i.
   $$
   Hence every element of $V \otimes W$ is a sum of finitely many pure tensors, and if $\dim_F V = 1$, every element of $V \otimes W$ is a pure tensor.
4. (Coefficients of pure tensors, and zero) If $v \in V$ and $w \in W$, then $(v \otimes w)(b_i^\vee, c_j^\vee) = b_i^\vee(v)\, c_j^\vee(w)$ for all $(i, j) \in X$; that is, the coefficients of $v \otimes w$ in (2) are products of coordinates. Moreover, $v \otimes w = 0$ exactly when $v = 0_V$ or $w = 0_W$.
:::

## 직관

텐서곱은 "$V$의 벡터와 $W$의 벡터를 곱한 것"들을 담는 공간입니다. 기저로 말하면 $b_i$와 $c_j$를 짝지은 $nm$개의 기호 $b_i \otimes c_j$를 기저로 하는 공간이고, 그 원소는 $n \times m$개의 계수의 표입니다((2)). 두 벡터의 곱 $v \otimes w$는 좌표를 곱한 표 $b_i^\vee(v)\,c_j^\vee(w)$로 적힙니다((4)).

이 사이트는 그런 공간을 기호를 늘어놓아 만들지 않고, 이미 있는 대상인 "$V^\vee \times W^\vee$ 위의 쌍선형 범함수"로 만듭니다. 벡터 $v$는 범함수를 넣으면 수 $f(v)$를 내놓는 것으로 볼 수 있으므로($\eta_V(v)$), $v$와 $w$의 곱으로는 두 범함수의 쌍 $(f, g)$를 받아 두 값의 곱 $f(v)g(w)$를 내놓는 함수가 자연스럽습니다. 이렇게 정하면 쌍선형성((1))은 수의 곱의 분배법칙에서 바로 나옵니다.

곱한 것들의 합이 다시 곱한 것이 된다는 보장은 없습니다. 계수의 표가 $v \otimes w$이면 표의 모든 행이 한 행의 배수이므로, $2 \times 2$ 부분의 값이 $a_{1,1}a_{2,2} = a_{1,2}a_{2,1}$을 만족해야 합니다. 단위행렬 모양의 표 $b_1 \otimes c_1 + b_2 \otimes c_2$는 그렇지 않습니다(아래 반례).

## 증명

:::proof
**순수 텐서가 정의된다는 것**은 정의 문단에 적었다. $\eta_V(v)$, $\eta_W(w)$가 쌍대공간의 원소라는 것은 [[dual-space|쌍대공간과 쌍대기저]]의 (5)의 (i)이다.

**(1)** $(f, g) \in V^\vee \times W^\vee$에서 $f$, $g$가 선형이므로
$$
\begin{aligned}
&((v + v') \otimes w)(f, g) \\
&\quad = \bigl(f(v) + f(v')\bigr) g(w) \\
&\quad = f(v)g(w) + f(v')g(w), \\
&((\alpha v) \otimes w)(f, g) \\
&\quad = \alpha f(v)\, g(w)
\end{aligned}
$$
이고, 오른쪽은 각각 $(v \otimes w + v' \otimes w)(f, g)$와 $(\alpha(v \otimes w))(f, g)$이다([[bilinear-map-over-a-field|쌍선형사상]]의 연산은 값마다이다). 두 쌍선형 범함수가 모든 $(f, g)$에서 값이 같으므로 같다([[bilinear-map-over-a-field|쌍선형사상]]의 (1)). 둘째 변수의 두 등식은 $g$의 선형성과 $F$의 곱의 가환성으로 같은 방법으로 얻는다. 따라서 이 함수는 쌍선형사상이고, 나머지 주장은 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)이다.

**(2)** [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $V^\vee$, $W^\vee$는 유한차원이고, 같은 항목의 (2)의 (ii)에 의해 $b_1^\vee, \dots, b_n^\vee$와 $c_1^\vee, \dots, c_m^\vee$는 각각 $V^\vee$, $W^\vee$의 기저이다. 같은 항목의 (5)의 (iii)에 의해 이 두 기저의 쌍대기저의 $i$번째, $j$번째 항은 $\eta_V(b_i)$, $\eta_W(c_j)$이다. 그러므로 [[bilinear-map-over-a-field|쌍선형사상]]의 (6)을 $V^\vee$, $W^\vee$와 이 두 기저에 쓰면, 거기서의 $\varepsilon_{i,j}$는 $(f, g)$에서의 값이
$$
\eta_V(b_i)(f)\, \eta_W(c_j)(g) = f(b_i)\, g(c_j)
$$
인 쌍선형 범함수, 곧 $b_i \otimes c_j$이다. 따라서 그 항목의 (6)의 (ii)가 (i)이고, (6)의 (i)이 (iii)의 앞 문장이며, (6)의 (iii)이 (iii)의 뒤 문장과 (iv)이다(차원은 $nm = \dim_F V \cdot \dim_F W$이고, $n = 0$이거나 $m = 0$이면 원소는 영함수 하나뿐이다. $V = \{0_V\}$인 것은 $n = 0$인 것과 같다 — [[dimension-over-a-field|체 위의 차원]]의 (6)). (iii)의 좌표: (i)의 식의 오른쪽 이중 합을 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)과 (9)로 $X$ 위의 합으로 고치고, 그 합을 같은 항목의 정의와 (1)의 (i)에 의해 나열 $h$로 계산하면 $B = \sum_{k=1}^{nm} B(b_{i_k}^\vee, c_{j_k}^\vee)\, (b_{i_k} \otimes c_{j_k})$이다(여기서 $h(k) = (i_k, j_k)$). 기저에 관한 좌표는 하나뿐이므로([[basis-over-a-field|체 위의 기저와 좌표]]) 이것이 좌표이다.

(ii): $(f, g)$를 하나 고정하면 $B$에서의 값이 $B(f, g)$인 함수 $V \otimes W \to F$는 연산이 값마다이므로 선형사상이다. 그래서 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해, $(b_k^\vee, c_l^\vee)$에서의 값을 두 번 나누어 계산하면
$$
\begin{aligned}
B(b_k^\vee, c_l^\vee)
&= \sum_{i=1}^{n} \sum_{j=1}^{m} a_{i,j}\, b_k^\vee(b_i)\, c_l^\vee(c_j)
\end{aligned}
$$
이다. [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)에 의해 $c_l^\vee(c_j)$는 $j = l$일 때만 $1$이고 그 밖에는 $0$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)에 의해 안쪽 합은 $a_{i,l}\, b_k^\vee(b_i)$이고, 같은 이유로 바깥 합은 $a_{k,l}$이다.

**(3)** $a_{i,j} = B(b_i^\vee, c_j^\vee)$로 두면, $w$에서의 값이 $b_i \otimes w$인 함수가 (1)에 의해 선형사상이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $b_i \otimes w_i = \sum_{j=1}^{m} a_{i,j}\, (b_i \otimes c_j)$이다. 이것을 $i$에 대해 더하면 (2)의 (i)에 의해 $B$이다. 마지막 문장: $\dim_F V = 1$이면 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 기저의 길이가 $1$이므로 $n = 1$이고, $B = b_1 \otimes w_1$은 순수 텐서이다.

**(4)** 앞 문장은 정의 $(v \otimes w)(f, g) = f(v)g(w)$에 $f = b_i^\vee$, $g = c_j^\vee$를 넣은 것이다. $v = 0_V$이거나 $w = 0_W$이면 (1)에 의해 $v \otimes w = 0$이다. 거꾸로 $v \ne 0_V$이고 $w \ne 0_W$이면, $V$와 $W$가 유한차원이므로 [[dual-space|쌍대공간과 쌍대기저]]의 (4)에 의해 $f(v) = 1$인 $f \in V^\vee$와 $g(w) = 1$인 $g \in W^\vee$가 있고, $(v \otimes w)(f, g) = 1 \ne 0$이므로 $v \otimes w \ne 0$이다.
:::

## 예시와 반례

:::example[두 일차결합의 텐서곱]
$F = \mathbb{Q}$, $V = W = \mathbb{Q}^2$이고 표준기저 $e_1, e_2$를 쓴다. (1)에 의해
$$
\begin{aligned}
&(e_1 + e_2) \otimes (e_1 - e_2) \\
&\quad = e_1 \otimes e_1 - e_1 \otimes e_2 \\
&\qquad + e_2 \otimes e_1 - e_2 \otimes e_2
\end{aligned}
$$
이다. 계수 $1, -1, 1, -1$은 (4)대로 좌표 $(1, 1)$과 $(1, -1)$의 곱 $1 \cdot 1$, $1 \cdot (-1)$, $1 \cdot 1$, $1 \cdot (-1)$이다. 값으로 확인하면, $f = e_1^\vee$, $g = e_2^\vee$에서 $(e_1 + e_2) \otimes (e_1 - e_2)$의 값은 $f(e_1 + e_2)\, g(e_1 - e_2) = 1 \cdot (-1) = -1$이고, 이것이 $e_1 \otimes e_2$의 계수이다.
:::

:::example[한쪽이 F 이면 모든 원소가 순수 텐서이다]
$V = F$로 두면 $F$는 $1$차원이고 $1$ 하나가 기저이다. (3)에 의해 $F \otimes W$의 모든 원소는 $1 \otimes w$ 꼴이고, (4)에 의해 $1 \otimes w = 1 \otimes w'$이면 $1 \otimes (w - w') = 0$이므로 $w = w'$이다. 그래서 $w$에서의 값이 $1 \otimes w$인 사상은 $W$에서 $F \otimes W$로의 전단사이고, (1)에 의해 선형이므로 동형사상이다.
:::

:::counterexample[두 순수 텐서의 합은 순수 텐서가 아닐 수 있다]
$\dim_F V \ge 2$, $\dim_F W \ge 2$이고 $b_1, b_2$와 $c_1, c_2$가 각각 $V$, $W$의 기저의 처음 두 항이라 하자. $B = b_1 \otimes c_1 + b_2 \otimes c_2$이면 (2)의 (ii)에 의해 $B$의 계수는 $a_{1,1} = a_{2,2} = 1$, $a_{1,2} = a_{2,1} = 0$이다. 만일 $B = v \otimes w$이면 (4)와 (2)의 (ii)에 의해 $a_{i,j} = b_i^\vee(v)\, c_j^\vee(w)$이므로
$$
\begin{aligned}
a_{1,1}a_{2,2} &= b_1^\vee(v) c_1^\vee(w) b_2^\vee(v) c_2^\vee(w) \\
&= a_{1,2}a_{2,1}
\end{aligned}
$$
이어야 한다. 그런데 왼쪽은 $1$, 오른쪽은 $0$이다. 따라서 $B$는 순수 텐서가 아니다. 한쪽의 차원이 $1$이면 (3)에 의해 이런 예가 없다.
:::

## 확인 질문

:::check[$\dim_{\mathbb{Q}} V = 2$, $\dim_{\mathbb{Q}} W = 3$이면 $\dim_{\mathbb{Q}}(V \otimes W)$는?]
(2)의 (iv)에 의해 $2 \cdot 3 = 6$이다.
:::

:::check[$F = \mathbb{Q}$에서 $v \otimes w = v' \otimes w' \ne 0$이면 $v = v'$이어야 하는가?]
아니다. $\alpha \in \mathbb{Q}$가 $0$도 $1$도 아니면 $v' = \alpha v$, $w' = \alpha^{-1} w$로 둘 때 (1)에 의해 $v' \otimes w' = \alpha\alpha^{-1}(v \otimes w) = v \otimes w$이다. 그런데 (4)에 의해 $v \ne 0_V$이므로 $v' - v = (\alpha - 1)v \ne 0_V$이다. 예를 들어 $(2v) \otimes w = v \otimes (2w)$이다. 원소가 $0$과 $1$뿐인 체 $\mathbb{Z}_2$에서는 이렇게 고를 $\alpha$가 없다.
:::

:::check[$B \in V \otimes W$가 모든 $(i, j)$에서 $B(b_i^\vee, c_j^\vee) = 0$이면 $B$는 무엇인가?]
(2)의 (i)에 의해 $B$는 모든 계수가 $0$인 합이므로 $B = 0$이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)).
:::
