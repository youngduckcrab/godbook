---
title: 텐서곱과 선형사상의 공간
title_en: Tensor Products and Spaces of Linear Maps
aliases: [텐서곱과 선형사상의 공간, 쌍대공간과의 텐서곱, 텐서곱의 자리 바꾸기, 양쪽에서 곱하는 사상의 대각합, tensor product and Hom, "V^∨ ⊗ W ≅ L(V, W)", swap map of a tensor product, trace of two-sided multiplication]
kind: theorem
field: linear-algebra
msc: ["15A69"]
level: undergrad
summary: "체 F 위의 유한차원 벡터공간 V, W 에 대하여 모든 순수 텐서에서 f ⊗ w 를 v 에서의 값이 f(v)w 인 선형사상으로 보내는 선형사상 κ_{V,W} : V^∨ ⊗ W → L(V, W) 가 정확히 하나 있고 동형사상이다. 자리 바꾸기 s_{V,W} : V ⊗ W → W ⊗ V 는 v ⊗ w 를 w ⊗ v 로 보내는 동형사상이고, F ⊗ V 와 V ⊗ F 는 V 와 동형이다. κ 아래에서 P^∨ ⊗ Q 는 T 를 Q ∘ T ∘ P 로 보내는 사상에 대응하고, 그래서 L(V, W) 위에서 T 를 Q ∘ T ∘ P 로 보내는 사상의 대각합은 tr P · tr Q 이다."
requires: [function, function-composition, inverse-function, field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group, dual-space, dual-map, bilinear-map-over-a-field, tensor-product-of-vector-spaces, universal-property-of-tensor-product, tensor-product-of-linear-maps]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, Definition 1.48 뒤 문단과 텐서의 형을 말하는 문단(p.17), Problem 1.49 (c)(p.18); 3.5절 Orthogonality of characters, Theorem 3.8 의 증명(p.37)"
    checked: original
    note: "출처 Problem 1.49 (c)는 V 가 유한차원일 때 자연스러운 동형사상 V* ⊗ W → Hom(V, W) 를 만들라는 문제이고, '자연스러운'은 기저를 고르지 않고 정의한다는 뜻이라고 적는다. 이 항목의 (1)이 그 동형사상 κ_{V,W} 이고, 보편 성질로 기저 없이 정의한 뒤 기저는 동형임을 보일 때만 쓴다. Theorem 3.8 의 증명은 (χ_V, χ_W) 를 χ_V(g)χ_{W*}(g) = χ_{V⊗W*}(g) 의 평균으로 고쳐 쓰고, 끝에서 dim(V ⊗ W*)^G = dim Hom_G(W, V) 라고 적는다. 이 마지막 등식은 V ⊗ W* 와 Hom(W, V) 의 대응을 쓰는데, 이 항목의 κ_{W,V} 는 W^∨ ⊗ V 에서 출발하므로 (2)의 자리 바꾸기를 거친 것과 같다. 1.10절(p.17)은 V ⊗ V* 꼴인 (1, 1) 형 텐서를 'linear operators' 라 부르는데, κ_{V,V} 가 이 대응을 기저 없이 준 것이다. 같은 쪽의 'in general, there are elements of V ⊗ W which are not pure tensors' 를 반례 'ℚ² 의 항등사상은 순수 텐서에 대응하지 않는다'가 κ 를 거쳐 ℚ² 에서 본 것이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 5.3.1 Linear transformations as tensors 의 Proposition 5.5 와 그 증명, 뒤의 Remark(p.244–245)"
    checked: original
    note: "출처 Proposition 5.5 는 1-1 텐서 F ∈ L(X₁, X₂′; F) 마다 모든 x₁, x₂′ 에서 F(x₁, x₂′) = ⟨Tx₁, x₂′⟩ 인 선형사상 T : X₁ → X₂ 가 하나뿐으로 있다고 진술한다(⟨x, f⟩ 는 f(x) 의 표기). 이 항목의 (1)의 (ii) g(κ(B)(v)) = B(η_V(v), g) 가 같은 대응이고, 이 사이트는 V 와 V^∨∨ 를 같은 것으로 보지 않으므로 η_V 를 적는다. 출처의 존재 증명은 a_{k,j} = F(b_j, b̃_k) 를 성분으로 하는 행렬의 T 를 잡는 것이고, (1)의 (iv)의 κ^{-1}(T) 의 계수 c_j^∨(Tb_i) 가 그 성분과 같은 것이다. 출처는 '좌표 없는 증명'도 적는다. 이 항목은 κ 를 보편 성질로 기저 없이 정의하고 동형임을 차원과 전사로 보인다. 뒤의 Remark 는 이 F 가 T 대신 그 쌍대(adjoint)를 정한다고 볼 수도 있다고 적는다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.7 Decomposition of the Representation V ⊗ V, Theorem 7.14 의 증명 첫 문단(p.36)"
    checked: original
    note: "출처는 V ⊗ V 위의 선형사상 θ 를 기저 위에서 θ(v_i ⊗ v_j) = v_j ⊗ v_i 로 정한 뒤, 계산으로 θ(v ⊗ w) = w ⊗ v 라서 '기저 없이도 정의할 수 있다'고 적는다. 이 항목의 (2)의 s_{V,W} 는 그 사상을 서로 다른 두 공간 사이로 넓힌 것이고, 기저 없이 s_{V,W}(B)(g, f) = B(f, g) 로 정의한다. 기호 θ 는 이 강의에서 부분군의 지표에 쓰므로 s 를 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $V$, $W$, $V_1$, $W_1$은 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. $F$ 자신을 $F$ 위의 벡터공간으로 보는 것은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)의 것이다. 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, $L(V, W)$와 그 연산, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 쌍대공간 $V^\vee$, 쌍대기저 $b_i^\vee$, 이중 쌍대 사상 $\eta_V$는 [[dual-space|쌍대공간과 쌍대기저]], 쌍대사상 $P^\vee$는 [[dual-map|쌍대사상]]의 것이다. 텐서곱 $V \otimes W$와 순수 텐서 $v \otimes w$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]], 선형사상의 텐서곱 $P \otimes Q$는 [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 것이고, 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 아래에서 $n = \dim_F V$, $m = \dim_F W$이고, $b_1, \dots, b_n$은 $V$의 기저, $c_1, \dots, c_m$은 $W$의 기저이다.

1. ($V^\vee \otimes W$와 $L(V, W)$)
   - (i) $f \in V^\vee$, $w \in W$이면 $v \in V$에서의 값이 $f(v)\,w$인 함수 $V \to W$는 선형사상이다. 모든 $f \in V^\vee$, $w \in W$에서 $f \otimes w$를 이 선형사상으로 보내는 선형사상 $V^\vee \otimes W \to L(V, W)$가 정확히 하나 있다. 이것을 $\kappa_{V,W}$로 쓴다. 곧 모든 $f$, $w$, $v$에서
     $$
     \kappa_{V,W}(f \otimes w)(v) = f(v)\, w
     $$
     이다.
   - (ii) 모든 $B \in V^\vee \otimes W$, $v \in V$, $g \in W^\vee$에서
     $$
     \begin{aligned}
     &g\bigl(\kappa_{V,W}(B)(v)\bigr) \\
     &\quad = B\bigl(\eta_V(v), g\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $\kappa_{V,W}$는 동형사상이다.
   - (iv) 모든 $i$, $j$에서 $\kappa_{V,W}(b_i^\vee \otimes c_j)$는 $b_i$를 $c_j$로, $i$와 다른 $k$의 $b_k$를 $0_W$로 보내는 선형사상이다. $T \in L(V, W)$이면
     $$
     \begin{aligned}
     &\kappa_{V,W}^{-1}(T) \\
     &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} c_j^\vee(Tb_i) \\
     &\qquad\qquad \cdot (b_i^\vee \otimes c_j)
     \end{aligned}
     $$
     이다.
2. (자리 바꾸기) $B \in V \otimes W$이면 $(g, f) \in W^\vee \times V^\vee$에서의 값이 $B(f, g)$인 함수는 $W \otimes V$의 원소이다. 이것을 $s_{V,W}(B)$로 쓴다. 곧
   $$
   s_{V,W}(B)(g, f) = B(f, g)
   $$
   이다. $s_{V,W} : V \otimes W \to W \otimes V$는 선형사상이고, 모든 $v$, $w$에서 $s_{V,W}(v \otimes w) = w \otimes v$이며, 이런 선형사상은 $s_{V,W}$ 하나뿐이다. 또 $s_{W,V} \circ s_{V,W} = i_{V \otimes W}$이고, 그래서 $s_{V,W}$는 동형사상이고 그 역사상은 $s_{W,V}$이다.
3. ($F$와의 텐서곱) 모든 $\alpha \in F$, $v \in V$에서 $\alpha \otimes v$를 $\alpha v$로 보내는 선형사상 $F \otimes V \to V$가 정확히 하나 있고, 이것은 동형사상이며 그 역사상은 $v$를 $1 \otimes v$로 보낸다. 마찬가지로 $v \otimes \alpha$를 $\alpha v$로 보내는 선형사상 $V \otimes F \to V$가 정확히 하나 있고, 이것은 동형사상이며 그 역사상은 $v$를 $v \otimes 1$로 보낸다.
4. (사상의 텐서곱과의 맞물림) $P \in L(V_1, V)$, $Q \in L(W, W_1)$이면 모든 $B \in V^\vee \otimes W$에서
   $$
   \begin{aligned}
   &\kappa_{V_1,W_1}\bigl((P^\vee \otimes Q)(B)\bigr) \\
   &\quad = Q \circ \kappa_{V,W}(B) \circ P
   \end{aligned}
   $$
   이다.
5. (양쪽에서 곱하는 사상의 대각합) $P \in L(V, V)$, $Q \in L(W, W)$이면 $T \in L(V, W)$에서의 값이 $Q \circ T \circ P$인 함수 $M : L(V, W) \to L(V, W)$는 선형사상이고
   $$
   \operatorname{tr} M = \operatorname{tr} P \cdot \operatorname{tr} Q
   $$
   이다.
:::

:::english
Let $F$ be a field and let $V$, $W$, $V_1$, $W_1$ be finite-dimensional vector spaces over $F$. Below, $n = \dim_F V$, $m = \dim_F W$, $b_1, \dots, b_n$ is a basis of $V$ and $c_1, \dots, c_m$ is a basis of $W$.

1. ($V^\vee \otimes W$ and $L(V, W)$)
   - (i) If $f \in V^\vee$ and $w \in W$, the function $V \to W$ whose value at $v \in V$ is $f(v)\,w$ is linear. There is exactly one linear map $V^\vee \otimes W \to L(V, W)$ sending $f \otimes w$ to this linear map for all $f \in V^\vee$ and $w \in W$; it is written $\kappa_{V,W}$. That is, for all $f$, $w$, $v$,
     $$
     \kappa_{V,W}(f \otimes w)(v) = f(v)\, w.
     $$
   - (ii) For all $B \in V^\vee \otimes W$, $v \in V$ and $g \in W^\vee$,
     $$
     \begin{aligned}
     &g\bigl(\kappa_{V,W}(B)(v)\bigr) \\
     &\quad = B\bigl(\eta_V(v), g\bigr).
     \end{aligned}
     $$
   - (iii) $\kappa_{V,W}$ is an isomorphism.
   - (iv) For all $i$, $j$, $\kappa_{V,W}(b_i^\vee \otimes c_j)$ is the linear map sending $b_i$ to $c_j$ and $b_k$ to $0_W$ for every $k \ne i$. If $T \in L(V, W)$, then
     $$
     \begin{aligned}
     &\kappa_{V,W}^{-1}(T) \\
     &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} c_j^\vee(Tb_i) \\
     &\qquad\qquad \cdot (b_i^\vee \otimes c_j).
     \end{aligned}
     $$
2. (Swap) If $B \in V \otimes W$, the function whose value at $(g, f) \in W^\vee \times V^\vee$ is $B(f, g)$ is an element of $W \otimes V$, written $s_{V,W}(B)$; that is,
   $$
   s_{V,W}(B)(g, f) = B(f, g).
   $$
   The map $s_{V,W} : V \otimes W \to W \otimes V$ is linear, $s_{V,W}(v \otimes w) = w \otimes v$ for all $v$, $w$, and $s_{V,W}$ is the only linear map with this property. Moreover $s_{W,V} \circ s_{V,W} = i_{V \otimes W}$, so $s_{V,W}$ is an isomorphism with inverse $s_{W,V}$.
3. (Tensoring with $F$) There is exactly one linear map $F \otimes V \to V$ sending $\alpha \otimes v$ to $\alpha v$ for all $\alpha \in F$ and $v \in V$; it is an isomorphism, and its inverse sends $v$ to $1 \otimes v$. Likewise there is exactly one linear map $V \otimes F \to V$ sending $v \otimes \alpha$ to $\alpha v$; it is an isomorphism, and its inverse sends $v$ to $v \otimes 1$.
4. (Compatibility with tensor products of maps) If $P \in L(V_1, V)$ and $Q \in L(W, W_1)$, then for all $B \in V^\vee \otimes W$,
   $$
   \begin{aligned}
   &\kappa_{V_1,W_1}\bigl((P^\vee \otimes Q)(B)\bigr) \\
   &\quad = Q \circ \kappa_{V,W}(B) \circ P.
   \end{aligned}
   $$
5. (Trace of two-sided multiplication) If $P \in L(V, V)$ and $Q \in L(W, W)$, then the function $M : L(V, W) \to L(V, W)$ whose value at $T \in L(V, W)$ is $Q \circ T \circ P$ is linear, and
   $$
   \operatorname{tr} M = \operatorname{tr} P \cdot \operatorname{tr} Q.
   $$
:::

## 직관

범함수 $f$와 벡터 $w$가 있으면 "$f$로 재고 그 수만큼 $w$를 늘이는" 선형사상, 곧 $v$에서의 값이 $f(v)w$인 사상을 만들 수 있습니다. 이 사상의 상은 $w$ 하나가 생성하는 부분공간 안에 있습니다. 이런 사상은 $f$와 $w$에 대해 쌍선형이므로 보편 성질에 의해 $V^\vee \otimes W$에서 나가는 선형사상 $\kappa_{V,W}$가 생기고, 차원이 같으며($nm$) 모든 선형사상이 이런 사상의 합이므로 동형사상입니다((1)). 기저로 보면 $b_i^\vee \otimes c_j$는 "$b_i$를 $c_j$로 보내고 나머지 기저는 $0$으로 보내는" 사상, 곧 행렬로는 $(j, i)$ 성분만 $1$인 행렬에 대응합니다.

$P \otimes Q$가 $V^\vee \otimes W$ 위에서 하는 일을 $L(V, W)$로 옮기면 "앞에서 $P$를, 뒤에서 $Q$를 합성하는 것"이 됩니다((4)). 앞자리에 $P$ 대신 $P^\vee$가 오는 까닭은 $V^\vee$의 원소 $f$를 $P$로 끌어오면 $f \circ P$가 되기 때문입니다. 그래서 $T$를 $Q \circ T \circ P$로 보내는 사상의 대각합은 $P^\vee \otimes Q$의 대각합, 곧 $\operatorname{tr} P^\vee \cdot \operatorname{tr} Q = \operatorname{tr} P \cdot \operatorname{tr} Q$입니다((5)). 표현의 지표를 계산할 때 이 사상이 나옵니다.

## 증명

:::idea
$\kappa_{V,W}$는 보편 성질로 만들고, 기저 위에서 모든 $T$가 $\kappa_{V,W}$의 값임을 보인 뒤 차원으로 동형을 얻는다. 나머지 등식은 양쪽이 선형이고 순수 텐서에서 같다는 것과 보편 성질의 (4)로 보인다. (5)는 (4)로 $M$을 $P^\vee \otimes Q$로 옮겨 대각합을 계산한다.
:::

:::hint
(1)의 (iii)에서 $\dim_F (V^\vee \otimes W)$와 $\dim_F L(V, W)$는 둘 다 $nm$이다([[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv), [[dual-space|쌍대공간과 쌍대기저]]의 (1)과 (3)). 그러면 전사만 보이면 된다.
:::

:::hint
(5)에서 (4)를 $V_1 = V$, $W_1 = W$에 쓰면 $\kappa_{V,W} \circ (P^\vee \otimes Q) = M \circ \kappa_{V,W}$이다.
:::

:::proof
**(1)의 (i)** $f \in V^\vee$, $w \in W$이고 $v, v' \in V$, $\alpha \in F$이면 $f$의 선형성과 [[vector-space-over-a-field|체 위의 벡터공간]]의 조건에 의해 $f(v + v')\,w = f(v)\,w + f(v')\,w$이고 $f(\alpha v)\,w = \alpha\bigl(f(v)\,w\bigr)$이므로, $v$에서의 값이 $f(v)\,w$인 함수는 $L(V, W)$의 원소이다. 이것을 $E(f, w)$라 하자. 벡터공간의 조건과 $L(V, W)$의 연산이 값마다라는 것에 의해, 모든 $v$에서
$$
\begin{aligned}
(f + f')(v)\, w &= f(v)\, w + f'(v)\, w, \\
(\alpha f)(v)\, w &= \alpha\bigl(f(v)\, w\bigr), \\
f(v)\,(w + w') &= f(v)\, w + f(v)\, w', \\
f(v)\,(\alpha w) &= \alpha\bigl(f(v)\, w\bigr)
\end{aligned}
$$
이다(넷째 줄은 $F$의 곱의 가환성을 쓴다). 함수의 같음에 의해 $E : V^\vee \times W \to L(V, W)$는 쌍선형사상이다. [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $V^\vee$는 유한차원이므로 [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (1)을 $V^\vee$, $W$, $U = L(V, W)$, $\beta = E$에 쓰면, 모든 $f$, $w$에서 $f \otimes w$를 $E(f, w)$로 보내는 선형사상이 정확히 하나 있다.

**(1)의 (ii)** $v \in V$, $g \in W^\vee$를 고정하자. $B$에서의 값이 $g\bigl(\kappa_{V,W}(B)(v)\bigr)$인 함수 $V^\vee \otimes W \to F$는 선형사상 $\kappa_{V,W}$, $v$에서의 값을 매기는 함수 $L(V, W) \to W$(연산이 값마다이므로 선형), $g$의 합성이므로 선형사상이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)). $B$에서의 값이 $B(\eta_V(v), g)$인 함수도 쌍선형 범함수의 연산이 값마다이므로 선형사상이다. 순수 텐서에서는 $\eta_V$의 정의에 의해
$$
\begin{aligned}
g\bigl(f(v)\, w\bigr) &= f(v)\, g(w) \\
&= \eta_V(v)(f)\, g(w) \\
&= (f \otimes w)\bigl(\eta_V(v), g\bigr)
\end{aligned}
$$
이므로 두 함수의 값이 같다. [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)($U = F$)에 의해 두 함수는 같다.

**(1)의 (iv)** (i)과 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)에 의해 $\kappa_{V,W}(b_i^\vee \otimes c_j)(b_k) = b_i^\vee(b_k)\, c_j$는 $k = i$이면 $c_j$, $k \ne i$이면 $0_W$이다. $T \in L(V, W)$이고 $B_T$가 주어진 식의 오른쪽이라 하자. $\kappa_{V,W}$와 "$b_k$에서의 값을 매기는 함수 $L(V, W) \to W$"는 선형사상이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)을 바깥 합과 안쪽 합에 쓰면
$$
\begin{aligned}
&\kappa_{V,W}(B_T)(b_k) \\
&\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} c_j^\vee(Tb_i)\, b_i^\vee(b_k)\, c_j \\
&\quad = \sum_{j=1}^{m} c_j^\vee(Tb_k)\, c_j = Tb_k
\end{aligned}
$$
이다. 둘째 등호는 $i \ne k$인 항이 $0_W$라는 것과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i), (4)의 (iv)이고, 셋째 등호는 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (iii)을 $W$와 $c_1, \dots, c_m$에 쓴 것이다. 같은 항목의 (1)의 유일성에 의해 $\kappa_{V,W}(B_T) = T$이다. 따라서 $\kappa_{V,W}$는 전사이고, (iii)에 의해 단사이므로 $\kappa_{V,W}^{-1}(T) = B_T$이다.

**(1)의 (iii)** [[dual-space|쌍대공간과 쌍대기저]]의 (3)과 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $\dim_F (V^\vee \otimes W) = nm$이고, [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 $\dim_F L(V, W) = nm$이다. (iv)의 계산(그 계산은 (iii)을 쓰지 않는다)에 의해 $\kappa_{V,W}$는 전사이므로, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 동형사상이다.

**(2)** $B$가 $V^\vee \times W^\vee$ 위의 쌍선형 범함수이면, 둘째 변수를 고정했을 때 첫째 변수에 선형이고 첫째 변수를 고정했을 때 둘째 변수에 선형이므로, 자리를 바꾼 함수, 곧 $(g, f)$에서의 값이 $B(f, g)$인 함수도 두 변수에 각각 선형이다. 곧 $s_{V,W}(B) \in W \otimes V$이다. 연산이 값마다이므로 $s_{V,W}(B + \alpha B')(g, f) = B(f, g) + \alpha B'(f, g)$이고, $s_{V,W}$는 선형사상이다. 순수 텐서에서는 $F$의 곱의 가환성에 의해
$$
\begin{aligned}
&s_{V,W}(v \otimes w)(g, f) \\
&\quad = f(v)\, g(w) = g(w)\, f(v) \\
&\quad = (w \otimes v)(g, f)
\end{aligned}
$$
이므로 $s_{V,W}(v \otimes w) = w \otimes v$이다. 유일성은 [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)이다. 끝으로 모든 $(f, g)$에서 $s_{W,V}(s_{V,W}(B))(f, g) = s_{V,W}(B)(g, f) = B(f, g)$이므로 $s_{W,V} \circ s_{V,W} = i_{V \otimes W}$이고, $V$와 $W$를 바꾸어 $s_{V,W} \circ s_{W,V} = i_{W \otimes V}$이다. 양쪽 역함수가 있으므로 $s_{V,W}$는 동형사상이고 역사상은 $s_{W,V}$이다([[inverse-function|역관계와 역함수]]).

**(3)** $(\alpha, v)$에서의 값이 $\alpha v$인 함수 $\beta : F \times V \to V$는 벡터공간의 조건과 $F$의 곱의 가환성에 의해 쌍선형사상이다($(\alpha + \alpha')v = \alpha v + \alpha' v$, $(\gamma\alpha)v = \gamma(\alpha v)$, $\alpha(v + v') = \alpha v + \alpha v'$, $\alpha(\gamma v) = \gamma(\alpha v)$). [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (1)에 의해 $\alpha \otimes v$를 $\alpha v$로 보내는 선형사상 $T = T_\beta : F \otimes V \to V$가 정확히 하나 있다. $T(1 \otimes v) = v$이므로 $T$는 전사이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F F = 1$이므로 $\dim_F (F \otimes V) = n$이고([[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)), [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $T$는 동형사상이다. $T(1 \otimes v) = v$이므로 $T^{-1}(v) = 1 \otimes v$이다. 둘째 사상은 $T \circ s_{V,F}$이다. (2)에 의해 이것은 동형사상의 합성으로 동형사상이고 $(T \circ s_{V,F})(v \otimes \alpha) = T(\alpha \otimes v) = \alpha v$이며, 유일성은 [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)이다. 그 역사상은 $s_{F,V} \circ T^{-1}$이고 $v$를 $s_{F,V}(1 \otimes v) = v \otimes 1$로 보낸다.

**(4)** $P^\vee \in L(V^\vee, V_1^\vee)$이므로 $P^\vee \otimes Q : V^\vee \otimes W \to V_1^\vee \otimes W_1$이다. $B$에서의 값이 왼쪽인 함수 $V^\vee \otimes W \to L(V_1, W_1)$은 선형사상의 합성이므로 선형사상이다. $B$에서의 값이 오른쪽인 함수도 $\kappa_{V,W}$와 "$T$를 $Q \circ T \circ P$로 보내는 함수"의 합성이고, 뒤의 함수는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (i), (ii)에 의해 선형이므로 선형사상이다. 순수 텐서 $f \otimes w$에서 두 값을 $v_1 \in V_1$에서 매기면 [[dual-map|쌍대사상]]의 정의와 $Q$의 선형성에 의해
$$
\begin{aligned}
&\kappa_{V_1,W_1}(P^\vee f \otimes Qw)(v_1) \\
&\quad = f(Pv_1)\, Qw \\
&\quad = Q\bigl(f(Pv_1)\, w\bigr) \\
&\quad = Q\bigl(\kappa_{V,W}(f \otimes w)(Pv_1)\bigr)
\end{aligned}
$$
이다. 두 선형사상 $V_1 \to W_1$이 모든 점에서 같으므로 같고, [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)($U = L(V_1, W_1)$)에 의해 두 함수는 같다.

**(5)** $M$이 선형인 것은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (i), (ii)이다. (4)를 $V_1 = V$, $W_1 = W$에 쓰면 모든 $B$에서 $\kappa_{V,W}\bigl((P^\vee \otimes Q)(B)\bigr) = M\bigl(\kappa_{V,W}(B)\bigr)$이고, (1)의 (iii)에 의해 $\kappa_{V,W}$가 동형사상이므로 $M = \kappa_{V,W} \circ (P^\vee \otimes Q) \circ \kappa_{V,W}^{-1}$이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (4), [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (6), [[dual-map|쌍대사상]]의 (5)에 의해
$$
\begin{aligned}
\operatorname{tr} M &= \operatorname{tr}(P^\vee \otimes Q) \\
&= \operatorname{tr} P^\vee \cdot \operatorname{tr} Q \\
&= \operatorname{tr} P \cdot \operatorname{tr} Q
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[ℚ² 에서 순수 텐서에 대응하는 사상]
$V = W = \mathbb{Q}^2$에 표준기저 $e_1, e_2$를 쓰고 $f = e_1^\vee + 2e_2^\vee$, $w = (1, 3)$이라 하자. (1)의 (i)에 의해 $\kappa_{V,W}(f \otimes w)$는 $x = (x_1, x_2)$를
$$
\begin{aligned}
&(x_1 + 2x_2)(1, 3) \\
&\quad = (x_1 + 2x_2,\ 3x_1 + 6x_2)
\end{aligned}
$$
로 보낸다. 그 상은 $(1, 3)$의 스칼라배 전체이다. 한편 (1)의 (iv)의 식에 $T = i_V$를 넣으면 $e_j^\vee(e_i)$는 $i = j$일 때만 $1$이므로
$$
\kappa_{V,W}^{-1}(i_V) = e_1^\vee \otimes e_1 + e_2^\vee \otimes e_2
$$
이다.
:::

:::example[ℚ² 위의 양쪽 곱 사상의 대각합]
$V = W = \mathbb{Q}^2$이고 $P(x_1, x_2) = (x_1 + x_2, x_2)$, $Q(x_1, x_2) = (2x_1, 3x_2)$라 하자. $R_{j,i} = \kappa_{V,W}(e_i^\vee \otimes e_j)$는 (1)의 (iv)에 의해 $e_i$를 $e_j$로, 다른 기저 벡터를 $0$으로 보내는 사상이고, $\kappa_{V,W}$가 동형사상이므로 네 사상 $R_{j,i}$는 $L(V, W)$의 기저이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)). (1)의 (iv)의 식에 의해 $T$의 이 기저에 관한 $R_{j,i}$의 계수는 $e_j^\vee(Te_i)$이다. $R_{j,i}(x) = e_i^\vee(x)\, e_j$이고 $e_i^\vee(Pe_i) = 1$($i = 1, 2$)이며 $Qe_j$는 $e_j$의 $2$배나 $3$배이므로, $M(R_{j,i}) = Q \circ R_{j,i} \circ P$의 $R_{j,i}$의 계수 $e_j^\vee\bigl(Q(R_{j,i}(Pe_i))\bigr)$는 $j = 1$이면 $2$, $j = 2$이면 $3$이다. 네 계수를 더하면 $2 + 3 + 2 + 3 = 10$이고, (5)의 오른쪽 $\operatorname{tr} P \cdot \operatorname{tr} Q = 2 \cdot 5$와 같다.
:::

:::counterexample[ℚ² 의 항등사상은 순수 텐서에 대응하지 않는다]
$\kappa = \kappa_{\mathbb{Q}^2,\mathbb{Q}^2}$라 하자. $f \in (\mathbb{Q}^2)^\vee$, $w \in \mathbb{Q}^2$이면 $\kappa(f \otimes w)$의 값은 모두 $w$의 스칼라배이므로 그 상은 벡터 하나가 생성하는 부분공간이고 차원이 $1$ 이하이다. $i_{\mathbb{Q}^2}$의 상은 $\mathbb{Q}^2$로 차원이 $2$이다. 따라서 $\kappa^{-1}(i_{\mathbb{Q}^2}) = e_1^\vee \otimes e_1 + e_2^\vee \otimes e_2$는 순수 텐서가 아니다.
:::

## 확인 질문

:::check[$V = W$이고 $f \in V^\vee$, $v \in V$이면 $\operatorname{tr} \kappa_{V,V}(f \otimes v)$는 무엇인가?]
$f(v)$이다. $n \ge 1$이면 대각합은 $\sum_{i} b_i^\vee\bigl(\kappa_{V,V}(f \otimes v)(b_i)\bigr) = \sum_{i} f(b_i)\, b_i^\vee(v)$이고([[dual-map|쌍대사상]]의 (4)의 (i)), $f$의 선형성과 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (iii)에 의해 이것은 $f\bigl(\sum_i b_i^\vee(v)\, b_i\bigr) = f(v)$이다. $n = 0$이면 양쪽이 $0$이다.
:::

:::check[$s_{V,V}(v \otimes v)$는 무엇인가?]
(2)에 의해 $v \otimes v$이다. 그러나 $s_{V,V}$가 모든 원소를 그대로 두지는 않는다. $\mathbb{Q}^2$에서 $s(e_1 \otimes e_2) = e_2 \otimes e_1$이고, [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (ii)에 의해 이것은 $e_1 \otimes e_2$와 다르다.
:::

:::check[(3)의 동형사상 $F \otimes V \to V$는 $\alpha \otimes v$와 $1 \otimes \alpha v$를 각각 어디로 보내고, 둘은 같은가?]
둘 다 $\alpha v$로 간다. 실제로 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해 $\alpha \otimes v = \alpha(1 \otimes v) = 1 \otimes \alpha v$이다.
:::
