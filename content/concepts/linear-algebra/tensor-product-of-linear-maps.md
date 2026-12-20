---
title: 선형사상의 텐서곱과 그 대각합
title_en: Tensor Product of Linear Maps and Its Trace
aliases: [선형사상의 텐서곱, 텐서곱 사상, 크로네커 곱의 대각합, tensor product of linear maps, tensor product of operators, trace of a tensor product]
kind: theorem
field: linear-algebra
msc: ["15A69"]
level: undergrad
summary: "체 F 위의 유한차원 벡터공간 사이의 선형사상 P : V → V₁, Q : W → W₁ 에 대하여 모든 순수 텐서에서 (P ⊗ Q)(v ⊗ w) = Pv ⊗ Qw 인 선형사상 P ⊗ Q : V ⊗ W → V₁ ⊗ W₁ 이 정확히 하나 있고, 그 값은 쌍대사상으로 B 를 B(P^∨f, Q^∨g) 로 보내는 꼴이다. 이 대응은 합성과 항등을 지키고 각 자리에 선형이며, 동형사상을 동형사상으로 보낸다. 기저에 관한 계수는 두 행렬의 성분의 곱이고, P, Q 가 같은 공간 위의 사상이면 tr(P ⊗ Q) = tr P · tr Q 이다."
requires: [function, function-composition, inverse-function, cartesian-product, field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group, dual-space, dual-map, bilinear-map-over-a-field, tensor-product-of-vector-spaces, universal-property-of-tensor-product]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, 선형사상의 텐서곱 A ⊗ B 를 정의하는 문단(p.17); 3.4절 Duals and tensor products of representations, 텐서곱 표현과 그 지표의 문단(p.37)"
    checked: original
    note: "출처 1.10절은 선형사상 A : V → V′, B : W → W′ 에 대해 공식 (A ⊗ B)(v ⊗ w) = Av ⊗ Bw 로 선형사상 A ⊗ B : V ⊗ W → V′ ⊗ W′ 을 '정의할 수 있다'고 적고, 잘 정의된다는 것은 '(check that this is well defined!)' 라며 독자에게 맡긴다. 이 항목은 (v, w) 에서의 값이 Pv ⊗ Qw 인 함수가 쌍선형이라는 것과 텐서곱의 보편 성질로 그 확인을 하고, 정의의 기호를 A, B 대신 P, Q 로 쓴다(B 는 텐서곱의 원소에 쓴다). 3.4절은 표현의 텐서곱을 ρ_{V⊗W}(g) = ρ_V(g) ⊗ ρ_W(g) 로 정의한 뒤 '따라서 χ_{V⊗W}(g) = χ_V(g)χ_W(g)' 라고 적는다. 이 '따라서' 에 쓰인 사실이 이 항목의 (6) tr(P ⊗ Q) = tr P · tr Q 이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations, T ⊗ S 의 정의와 Exercise 7.7, Exercise 7.8, Exercise 7.10(p.34)"
    checked: original
    note: "출처는 T ∈ End(V), S ∈ End(V′) 에 대해 (T ⊗ S)(Σ v ⊗ v′) = Σ T(v) ⊗ S(v′) 로 T ⊗ S 를 정의한다(같은 공간 위의 사상만). Exercise 7.7 은 기저 {e_r ⊗ e′_s} 에 관한 T ⊗ S 의 행렬이 블록 꼴 (a_{ij}B) 가 된다고 하고, Exercise 7.8 은 Trace(T ⊗ S) = Trace(T)Trace(S) 를 보이라고 한다. 이 항목의 (5)는 Exercise 7.7 의 내용을 이중 첨자의 계수로 적은 것(블록 행렬로 늘어놓지 않는다)이고, (6)은 Exercise 7.8 이다. Exercise 7.10 은 텐서곱 표현의 지표가 χχ′ 임을 보이라는 문제이고 (6)을 쓰면 나온다. 출처는 V ⊗ V′ 를 몫공간으로 정의한 뒤 'a more practical way' 로 순수 텐서의 합의 계산 규칙을 적고, 그 뒤로는 그 규칙만 쓴다. 이 사이트의 텐서곱은 쌍대공간의 곱 위의 쌍선형 범함수이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $V$, $W$, $V_1$, $W_1$, $V_2$, $W_2$는 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이다. 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, $L(V, W)$와 그 연산, 영사상 $o$, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 쌍대기저 $b_i^\vee$는 [[dual-space|쌍대공간과 쌍대기저]], 쌍대사상 $P^\vee$는 [[dual-map|쌍대사상]]의 것이다. 텐서곱 $V \otimes W$와 순수 텐서 $v \otimes w$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 것이고, $T_\beta$는 [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 것이다. 기저에 관한 행렬은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

**선형사상의 텐서곱.** $P \in L(V, V_1)$, $Q \in L(W, W_1)$이면, 아래 (1)에 의해 $(v, w)$에서의 값이 $Pv \otimes Qw$인 함수 $V \times W \to V_1 \otimes W_1$은 쌍선형사상이고, 모든 $v \in V$, $w \in W$에서
$$
T(v \otimes w) = Pv \otimes Qw
$$
인 선형사상 $T : V \otimes W \to V_1 \otimes W_1$이 정확히 하나 있다. 이 $T$를 $P \otimes Q$로 쓰고 $P$와 $Q$의 **텐서곱**(tensor product)이라 한다. 선형사상 $P$, $Q$에 쓴 $P \otimes Q$는 늘 이 선형사상을 뜻하고, 벡터공간 $L(V, V_1) \otimes L(W, W_1)$의 순수 텐서를 뜻하지 않는다.

다음이 성립한다. 아래에서 $P, P' \in L(V, V_1)$, $Q, Q' \in L(W, W_1)$, $\alpha \in F$이고, $n = \dim_F V$, $m = \dim_F W$이며, $b_1, \dots, b_n$은 $V$의 기저, $c_1, \dots, c_m$은 $W$의 기저이다.

1. (정의하는 성질)
   - (i) $(v, w)$에서의 값이 $Pv \otimes Qw$인 함수 $V \times W \to V_1 \otimes W_1$은 쌍선형사상이고, $P \otimes Q$는 그 쌍선형사상의 $T_\beta$이다. 곧 $P \otimes Q$는 모든 $v$, $w$에서 $(P \otimes Q)(v \otimes w) = Pv \otimes Qw$인 단 하나의 선형사상이다.
   - (ii) 모든 $B \in V \otimes W$, $f \in V_1^\vee$, $g \in W_1^\vee$에서
     $$
     \begin{aligned}
     &(P \otimes Q)(B)(f, g) \\
     &\quad = B(P^\vee f,\ Q^\vee g)
     \end{aligned}
     $$
     이다.
   - (iii) 모든 $B \in V \otimes W$에서
     $$
     \begin{aligned}
     &(P \otimes Q)(B) \\
     &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee) \\
     &\qquad\qquad \cdot (Pb_i \otimes Qc_j)
     \end{aligned}
     $$
     이다.
2. (항등과 합성) $i_V \otimes i_W = i_{V \otimes W}$이다. $P_2 \in L(V_1, V_2)$, $Q_2 \in L(W_1, W_2)$이면
   $$
   \begin{aligned}
   &(P_2 \otimes Q_2) \circ (P \otimes Q) \\
   &\quad = (P_2 \circ P) \otimes (Q_2 \circ Q)
   \end{aligned}
   $$
   이다.
3. (각 자리에 선형)
   $$
   \begin{aligned}
   &(P + P') \otimes Q \\
   &\quad = P \otimes Q + P' \otimes Q, \\
   &(\alpha P) \otimes Q = \alpha (P \otimes Q), \\
   &P \otimes (Q + Q') \\
   &\quad = P \otimes Q + P \otimes Q', \\
   &P \otimes (\alpha Q) = \alpha (P \otimes Q)
   \end{aligned}
   $$
   이다. 곧 $(P, Q)$에서의 값이 $P \otimes Q$인 함수 $L(V, V_1) \times L(W, W_1) \to L(V \otimes W, V_1 \otimes W_1)$은 쌍선형사상이다. 또 $P \otimes Q = o$인 것은 정확히 $P = o$이거나 $Q = o$일 때이다.
4. (동형사상) $P$와 $Q$가 동형사상이면 $P \otimes Q$도 동형사상이고 $(P \otimes Q)^{-1} = P^{-1} \otimes Q^{-1}$이다.
5. (기저에 관한 계수) $p = \dim_F V_1$, $q = \dim_F W_1$이고 $\mathcal{U} = u_1, \dots, u_p$는 $V_1$의 기저, $\mathcal{Z} = z_1, \dots, z_q$는 $W_1$의 기저이며, $\mathcal{B} = b_1, \dots, b_n$, $\mathcal{C} = c_1, \dots, c_m$이라 하자. $p \ge 1$, $n \ge 1$이면 $[P]_{\mathcal{U}\mathcal{B}}$의 $(s, i)$ 성분을 $h_{s,i}$로, $q \ge 1$, $m \ge 1$이면 $[Q]_{\mathcal{Z}\mathcal{C}}$의 $(t, j)$ 성분을 $k_{t,j}$로 쓴다. 그러면 모든 $i$, $j$와 $s \in \{1, \dots, p\}$, $t \in \{1, \dots, q\}$에서
   $$
   \begin{aligned}
   &\bigl((P \otimes Q)(b_i \otimes c_j)\bigr)(u_s^\vee, z_t^\vee) \\
   &\quad = h_{s,i}\, k_{t,j}
   \end{aligned}
   $$
   이고, 곧
   $$
   \begin{aligned}
   &(P \otimes Q)(b_i \otimes c_j) \\
   &\quad = \sum_{s=1}^{p} \sum_{t=1}^{q} h_{s,i}\, k_{t,j}\, (u_s \otimes z_t)
   \end{aligned}
   $$
   이다.
6. (대각합) $V_1 = V$, $W_1 = W$이면, 곧 $P \in L(V, V)$, $Q \in L(W, W)$이면
   $$
   \operatorname{tr}(P \otimes Q) = \operatorname{tr} P \cdot \operatorname{tr} Q
   $$
   이다.
:::

:::english
Let $F$ be a field and let $V$, $W$, $V_1$, $W_1$, $V_2$, $W_2$ be finite-dimensional vector spaces over $F$.

**Tensor product of linear maps.** If $P \in L(V, V_1)$ and $Q \in L(W, W_1)$, then by (1) below the function $V \times W \to V_1 \otimes W_1$ whose value at $(v, w)$ is $Pv \otimes Qw$ is bilinear, and there is exactly one linear map $T : V \otimes W \to V_1 \otimes W_1$ with
$$
T(v \otimes w) = Pv \otimes Qw
$$
for all $v \in V$ and $w \in W$. This $T$ is written $P \otimes Q$ and called the **tensor product** of $P$ and $Q$. For linear maps $P$, $Q$, the notation $P \otimes Q$ always means this linear map, never a pure tensor of the vector space $L(V, V_1) \otimes L(W, W_1)$.

The following hold, where $P, P' \in L(V, V_1)$, $Q, Q' \in L(W, W_1)$, $\alpha \in F$, $n = \dim_F V$, $m = \dim_F W$, $b_1, \dots, b_n$ is a basis of $V$ and $c_1, \dots, c_m$ is a basis of $W$.

1. (Defining property)
   - (i) The function $V \times W \to V_1 \otimes W_1$ whose value at $(v, w)$ is $Pv \otimes Qw$ is bilinear, and $P \otimes Q$ is its $T_\beta$. That is, $P \otimes Q$ is the unique linear map with $(P \otimes Q)(v \otimes w) = Pv \otimes Qw$ for all $v$, $w$.
   - (ii) For all $B \in V \otimes W$, $f \in V_1^\vee$ and $g \in W_1^\vee$,
     $$
     \begin{aligned}
     &(P \otimes Q)(B)(f, g) \\
     &\quad = B(P^\vee f,\ Q^\vee g).
     \end{aligned}
     $$
   - (iii) For all $B \in V \otimes W$,
     $$
     \begin{aligned}
     &(P \otimes Q)(B) \\
     &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} B(b_i^\vee, c_j^\vee) \\
     &\qquad\qquad \cdot (Pb_i \otimes Qc_j).
     \end{aligned}
     $$
2. (Identity and composition) $i_V \otimes i_W = i_{V \otimes W}$. If $P_2 \in L(V_1, V_2)$ and $Q_2 \in L(W_1, W_2)$, then
   $$
   \begin{aligned}
   &(P_2 \otimes Q_2) \circ (P \otimes Q) \\
   &\quad = (P_2 \circ P) \otimes (Q_2 \circ Q).
   \end{aligned}
   $$
3. (Linear in each slot)
   $$
   \begin{aligned}
   &(P + P') \otimes Q \\
   &\quad = P \otimes Q + P' \otimes Q, \\
   &(\alpha P) \otimes Q = \alpha (P \otimes Q), \\
   &P \otimes (Q + Q') \\
   &\quad = P \otimes Q + P \otimes Q', \\
   &P \otimes (\alpha Q) = \alpha (P \otimes Q).
   \end{aligned}
   $$
   That is, the function $L(V, V_1) \times L(W, W_1) \to L(V \otimes W, V_1 \otimes W_1)$ whose value at $(P, Q)$ is $P \otimes Q$ is bilinear. Moreover, $P \otimes Q = o$ exactly when $P = o$ or $Q = o$.
4. (Isomorphisms) If $P$ and $Q$ are isomorphisms, then so is $P \otimes Q$, and $(P \otimes Q)^{-1} = P^{-1} \otimes Q^{-1}$.
5. (Coefficients with respect to bases) Let $p = \dim_F V_1$, $q = \dim_F W_1$, let $\mathcal{U} = u_1, \dots, u_p$ be a basis of $V_1$ and $\mathcal{Z} = z_1, \dots, z_q$ a basis of $W_1$, and let $\mathcal{B} = b_1, \dots, b_n$, $\mathcal{C} = c_1, \dots, c_m$. When $p \ge 1$ and $n \ge 1$, write $h_{s,i}$ for the $(s, i)$ entry of $[P]_{\mathcal{U}\mathcal{B}}$; when $q \ge 1$ and $m \ge 1$, write $k_{t,j}$ for the $(t, j)$ entry of $[Q]_{\mathcal{Z}\mathcal{C}}$. Then for all $i$, $j$ and all $s \in \{1, \dots, p\}$, $t \in \{1, \dots, q\}$,
   $$
   \begin{aligned}
   &\bigl((P \otimes Q)(b_i \otimes c_j)\bigr)(u_s^\vee, z_t^\vee) \\
   &\quad = h_{s,i}\, k_{t,j},
   \end{aligned}
   $$
   that is,
   $$
   \begin{aligned}
   &(P \otimes Q)(b_i \otimes c_j) \\
   &\quad = \sum_{s=1}^{p} \sum_{t=1}^{q} h_{s,i}\, k_{t,j}\, (u_s \otimes z_t).
   \end{aligned}
   $$
6. (Trace) If $V_1 = V$ and $W_1 = W$, that is, $P \in L(V, V)$ and $Q \in L(W, W)$, then
   $$
   \operatorname{tr}(P \otimes Q) = \operatorname{tr} P \cdot \operatorname{tr} Q.
   $$
:::

## 직관

$P \otimes Q$는 "두 자리를 따로 움직이는 사상"입니다. 순수 텐서 $v \otimes w$의 앞자리는 $P$로, 뒷자리는 $Q$로 보냅니다. 순수 텐서가 아닌 원소는 순수 텐서의 합이므로 선형성으로 값이 정해지는데, 그렇게 정한 값이 합으로 쓰는 방법에 따라 달라지지 않는다는 것이 보편 성질이 보장하는 내용입니다. (1)의 (ii)는 같은 사상을 기저 없이 적은 것입니다. $V \otimes W$의 원소는 두 범함수를 받는 함수이므로, $V_1^\vee$, $W_1^\vee$의 범함수를 쌍대사상으로 $V^\vee$, $W^\vee$에 끌어와서 넣으면 됩니다.

기저로 보면 $P \otimes Q$의 계수는 두 행렬의 성분을 하나씩 곱한 것입니다((5)). $(i, j)$번째 기저 벡터를 보낸 값의 $(i, j)$번째 계수는 $P$의 $i$번째 대각성분과 $Q$의 $j$번째 대각성분의 곱이므로, 이것을 모든 $(i, j)$에 대해 더한 대각합은 두 대각합의 곱이 됩니다((6)). 대각합의 합이 아니라 곱이라는 점이 텐서곱 표현의 지표가 두 지표의 곱이 되는 까닭입니다.

## 증명

:::idea
$P \otimes Q$는 보편 성질로 만들고, 나머지 등식은 모두 "양쪽이 선형사상이고 순수 텐서에서 값이 같다"를 확인한 뒤 보편 성질의 (4)로 끝낸다. 대각합은 나열한 기저에 관한 대각성분을 (5)로 계산한다.
:::

:::hint
(1)의 (i)의 쌍선형성은 [[bilinear-map-over-a-field|쌍선형사상]]의 (3)을 $v_1 \otimes w_1$을 내는 쌍선형사상과 $P$, $Q$에 쓰면 된다.
:::

:::hint
(6)에서 $V \otimes W$의 기저를 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iii)으로 나열하면, $k$번째 대각성분은 $k$번째 기저 벡터를 보낸 값의 $k$번째 좌표, 곧 $(b_i^\vee, c_j^\vee)$에서의 값이다.
:::

:::proof
**(1)의 (i)** [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해 $(v_1, w_1)$에서의 값이 $v_1 \otimes w_1$인 함수 $V_1 \times W_1 \to V_1 \otimes W_1$은 쌍선형사상이다. [[bilinear-map-over-a-field|쌍선형사상]]의 (3)을 이 쌍선형사상과 선형사상 $P$, $Q$, $i_{V_1 \otimes W_1}$에 쓰면 $(v, w)$에서의 값이 $Pv \otimes Qw$인 함수가 쌍선형사상이다. 이것을 $\beta$라 하면 [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (1)에 의해 모든 $v$, $w$에서 $T(v \otimes w) = \beta(v, w) = Pv \otimes Qw$인 선형사상 $T$는 $T_\beta$ 하나뿐이고, 정의에 의해 $P \otimes Q = T_\beta$이다.

**(1)의 (ii)** $f \in V_1^\vee$, $g \in W_1^\vee$를 고정하자. $B$에서의 값이 $(P \otimes Q)(B)(f, g)$인 함수 $V \otimes W \to F$는 선형사상이다. 선형사상 $P \otimes Q$와 "$(f, g)$에서의 값을 매기는 함수 $V_1 \otimes W_1 \to F$"(쌍선형 범함수의 연산이 값마다이므로 선형이다)의 합성이기 때문이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)). $B$에서의 값이 $B(P^\vee f, Q^\vee g)$인 함수 $V \otimes W \to F$도 같은 까닭으로 선형사상이다. 순수 텐서에서는 [[dual-map|쌍대사상]]의 정의에 의해
$$
\begin{aligned}
&(Pv \otimes Qw)(f, g) \\
&\quad = f(Pv)\, g(Qw) \\
&\quad = (P^\vee f)(v)\, (Q^\vee g)(w) \\
&\quad = (v \otimes w)(P^\vee f, Q^\vee g)
\end{aligned}
$$
이므로 두 함수의 값이 같다. [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)($U = F$)에 의해 두 함수는 같다. $f$, $g$는 아무것이었으므로 (ii)가 성립한다.

**(1)의 (iii)** (i)과 [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (1)의 식에 $\beta(b_i, c_j) = Pb_i \otimes Qc_j$를 넣은 것이다.

**(2)** $i_{V \otimes W}$는 선형사상이고 모든 순수 텐서에서 $i_{V \otimes W}(v \otimes w) = v \otimes w = i_V v \otimes i_W w$이므로, (1)의 (i)의 유일성에 의해 $i_V \otimes i_W = i_{V \otimes W}$이다. 둘째 등식의 왼쪽은 선형사상의 합성이므로 선형사상이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)), 모든 순수 텐서에서
$$
\begin{aligned}
&(P_2 \otimes Q_2)\bigl((P \otimes Q)(v \otimes w)\bigr) \\
&\quad = (P_2 \otimes Q_2)(Pv \otimes Qw) \\
&\quad = P_2 Pv \otimes Q_2 Qw
\end{aligned}
$$
이다. 이것은 $(P_2 \circ P) \otimes (Q_2 \circ Q)$의 $v \otimes w$에서의 값이므로, [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)에 의해 두 사상은 같다.

**(3)** 첫째 등식의 양쪽은 선형사상이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)). 순수 텐서에서 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해
$$
\begin{aligned}
&(P + P')v \otimes Qw \\
&\quad = Pv \otimes Qw + P'v \otimes Qw
\end{aligned}
$$
이고, 오른쪽은 $P \otimes Q + P' \otimes Q$의 $v \otimes w$에서의 값이다(선형사상의 덧셈은 값마다이다). [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)에 의해 두 사상은 같다. 나머지 세 등식도 같은 (1)의 나머지 등식으로 같은 방법으로 얻는다. 이 네 등식이 그 함수의 쌍선형성이다. *영*: $P = o$이면 첫째 등식에서 $P = P' = o$로 두면 $o \otimes Q = o \otimes Q + o \otimes Q$이므로 $o \otimes Q = o$이다. $Q = o$일 때도 같다. 거꾸로 $P \ne o$이고 $Q \ne o$이면 $Pv \ne 0_{V_1}$인 $v$와 $Qw \ne 0_{W_1}$인 $w$가 있고, [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (4)에 의해 $(P \otimes Q)(v \otimes w) = Pv \otimes Qw \ne 0$이므로 $P \otimes Q \ne o$이다.

**(4)** [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $P^{-1} \in L(V_1, V)$, $Q^{-1} \in L(W_1, W)$이다. (2)에 의해
$$
\begin{aligned}
&(P^{-1} \otimes Q^{-1}) \circ (P \otimes Q) \\
&\quad = i_V \otimes i_W = i_{V \otimes W}, \\
&(P \otimes Q) \circ (P^{-1} \otimes Q^{-1}) \\
&\quad = i_{V_1} \otimes i_{W_1} = i_{V_1 \otimes W_1}
\end{aligned}
$$
이다. 양쪽 역함수가 있으므로 $P \otimes Q$는 전단사, 곧 동형사상이고 그 역함수는 $P^{-1} \otimes Q^{-1}$이다([[inverse-function|역관계와 역함수]]).

**(5)** $(P \otimes Q)(b_i \otimes c_j) = Pb_i \otimes Qc_j$이고, [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (4)와 [[dual-map|쌍대사상]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&(Pb_i \otimes Qc_j)(u_s^\vee, z_t^\vee) \\
&\quad = u_s^\vee(Pb_i)\, z_t^\vee(Qc_j) = h_{s,i}\, k_{t,j}
\end{aligned}
$$
이다. 둘째 식은 이 계수를 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (i)에 넣은 것이다. $p = 0$이나 $q = 0$이면 $V_1 \otimes W_1 = \{0\}$이고 두 식은 모두 빈 주장이거나 $0 = 0$이다.

**(6)** $n = 0$이거나 $m = 0$이면 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $V \otimes W = \{0\}$이므로 $\operatorname{tr}(P \otimes Q) = 0$이고, $\operatorname{tr} P = 0$이거나 $\operatorname{tr} Q = 0$이므로 오른쪽도 $0$이다(대각합의 정의). $n \ge 1$, $m \ge 1$이라 하자. 대각합의 정의와 [[dual-map|쌍대사상]]의 (4)의 (i)($W = V$, $\mathcal{C} = \mathcal{B}$)에 의해
$$
\begin{aligned}
\operatorname{tr} P &= \sum_{i=1}^{n} b_i^\vee(Pb_i), \\
\operatorname{tr} Q &= \sum_{j=1}^{m} c_j^\vee(Qc_j)
\end{aligned}
$$
이다. $X = \{1, \dots, n\} \times \{1, \dots, m\}$으로 두고 나열 $h : \{1, \dots, nm\} \to X$를 하나 잡는다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 $|X| = nm$이다). [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iii)에 의해, $k$번째 항이 $h(k) = (i, j)$일 때의 $b_i \otimes c_j$인 열 $\mathcal{D}$는 길이 $nm$인 기저이고, 이 기저에 관한 $B$의 $k$번째 좌표는 $B(b_i^\vee, c_j^\vee)$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $[P \otimes Q]_{\mathcal{D}}$의 $(k, k)$ 성분은 $(P \otimes Q)(b_i \otimes c_j)$의 $k$번째 좌표, 곧 $\bigl((P \otimes Q)(b_i \otimes c_j)\bigr)(b_i^\vee, c_j^\vee)$이다. $(i, j) \in X$에서의 값이
$$
r(i, j) = b_i^\vee(Pb_i)\, c_j^\vee(Qc_j)
$$
인 함수 $r : X \to F$를 두면, (5)의 첫 식($\mathcal{U} = \mathcal{B}$, $\mathcal{Z} = \mathcal{C}$, $s = i$, $t = j$)과 [[dual-map|쌍대사상]]의 (4)의 (i)에 의해 그 성분은 $r(h(k))$이다. 따라서
$$
\begin{aligned}
&\operatorname{tr}(P \otimes Q) \\
&\quad = \sum_{k=1}^{nm} r(h(k)) = \sum_{(i, j) \in X} r(i, j) \\
&\quad = \Bigl(\sum_{i=1}^{n} b_i^\vee(Pb_i)\Bigr) \Bigl(\sum_{j=1}^{m} c_j^\vee(Qc_j)\Bigr) \\
&\quad = \operatorname{tr} P \cdot \operatorname{tr} Q
\end{aligned}
$$
이다. 첫째 등호는 대각합의 정의, 둘째 등호는 $X$ 위의 합의 정의, 셋째 등호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (10)과 (2)의 (i), 넷째 등호는 위의 두 식이다.
:::

## 예시와 반례

:::example[ℚ² 의 밀기 사상과 대각 사상의 텐서곱]
$V = W = \mathbb{Q}^2$에 표준기저 $e_1, e_2$를 쓰고, $P(x_1, x_2) = (x_1 + x_2, x_2)$, $Q(x_1, x_2) = (2x_1, 3x_2)$라 하자. $Pe_1 = e_1$, $Pe_2 = e_1 + e_2$, $Qe_1 = 2e_1$, $Qe_2 = 3e_2$이므로 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해
$$
\begin{aligned}
(P \otimes Q)(e_1 \otimes e_1) &= 2\,(e_1 \otimes e_1), \\
(P \otimes Q)(e_1 \otimes e_2) &= 3\,(e_1 \otimes e_2), \\
(P \otimes Q)(e_2 \otimes e_1) &= 2\,(e_1 \otimes e_1) \\
&\quad + 2\,(e_2 \otimes e_1), \\
(P \otimes Q)(e_2 \otimes e_2) &= 3\,(e_1 \otimes e_2) \\
&\quad + 3\,(e_2 \otimes e_2)
\end{aligned}
$$
이다. 각 줄에서 자기 자신의 계수는 차례로 $2$, $3$, $2$, $3$이고 그 합은 $10$이다. 한편 $\operatorname{tr} P = 1 + 1 = 2$, $\operatorname{tr} Q = 2 + 3 = 5$이므로 (6)과 맞는다. 셋째 줄의 $e_1 \otimes e_1$의 계수 $2$는 (5)에 의해 $h_{1,2}\,k_{1,1} = 1 \cdot 2$이다.
:::

:::example[스칼라배 두 개의 텐서곱]
$\lambda, \mu \in F$이면 (3)과 (2)에 의해
$$
\begin{aligned}
(\lambda\, i_V) \otimes (\mu\, i_W) &= \lambda\mu\,(i_V \otimes i_W) \\
&= \lambda\mu\, i_{V \otimes W}
\end{aligned}
$$
이다. 그래서 (6)의 양쪽은 $(nm) \cdot \lambda\mu$와 $(n \cdot \lambda)(m \cdot \mu)$로 같다([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)). 특히 $\mu = \lambda^{-1}$이면 $(\lambda\, i_V) \otimes (\lambda^{-1} i_W) = i_{V \otimes W}$이므로, $P \otimes Q = i_{V \otimes W}$에서 $P = i_V$를 끌어낼 수는 없다.
:::

:::counterexample[$(i_V + i_V) \otimes (i_W + i_W)$와 $i_V \otimes i_W + i_V \otimes i_W$]
$P \otimes Q$는 각 자리에 선형이지만 두 자리를 함께 더하는 것에는 선형이 아니다. (3)과 (2)에 의해 $(i_V + i_V) \otimes (i_W + i_W) = 4\, i_{V \otimes W}$이고 $i_V \otimes i_W + i_V \otimes i_W = 2\, i_{V \otimes W}$이다. $F = \mathbb{Q}$이고 $V = W = \mathbb{Q}$이면 $V \otimes W \ne \{0\}$이므로 $4\, i_{V \otimes W} \ne 2\, i_{V \otimes W}$이다. 그래서 $(P + P') \otimes (Q + Q')$는 $P \otimes Q + P' \otimes Q'$과 다를 수 있다. 또 (6)의 대각합은 두 대각합의 합이 아니라 곱이다. 첫째 예에서 $\operatorname{tr} P + \operatorname{tr} Q = 7$이고 $\operatorname{tr}(P \otimes Q) = 10$이다.
:::

## 확인 질문

:::check[$V = W = F$이면 $P \otimes Q$는 무엇인가?]
$F$ 위의 선형사상 $F \to F$는 어떤 $\lambda$, $\mu$로 $P = \lambda\, i_F$, $Q = \mu\, i_F$이다($\lambda = P(1)$, $\mu = Q(1)$). 위의 예에 의해 $P \otimes Q = \lambda\mu\, i_{F \otimes F}$이고, $\operatorname{tr}(P \otimes Q) = \lambda\mu = \operatorname{tr} P \cdot \operatorname{tr} Q$이다($F \otimes F$는 1차원이다).
:::

:::check[$P \in L(V, V)$가 $P \circ P = P$를 만족하면 $P \otimes P$도 그런가?]
그렇다. (2)에 의해 $(P \otimes P) \circ (P \otimes P) = (P \circ P) \otimes (P \circ P) = P \otimes P$이다.
:::

:::check[$\operatorname{tr}(i_V \otimes i_W)$는 무엇이고, 무엇과 맞는가?]
(2)와 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)에 의해 $(nm) \cdot 1$이고, (6)에 의해 $(n \cdot 1)(m \cdot 1)$이다. 이것은 $\dim_F(V \otimes W) = nm$([[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv))과 맞는다.
:::
