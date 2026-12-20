---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 1절 Dual spaces and dual bases, Exercises 1.1 (p.224) — 문제 '세 범함수가 쌍대기저가 되는 기저'의 1과 같은 발상(f_j(b_k) = δ 인 두 열에서 b 쪽이 일차독립임을 f_j 를 대어 본다)"
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 3.2절, Theorem 3.7 (p.231) — 문제 '전사와 쌍대사상의 단사'와 같은 대상(Ker A′ = (Ran A)^⊥ 에서 A 가 전사인 것과 A′ 이 단사인 것이 맞물린다)"
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 5.2절 Tensor Products, Exercises 5.2 (p.246) — 문제 'V^∨ ⊗ W 의 순수 텐서와 상의 차원'과 같은 대상(순수 텐서 전체가 텐서곱 전체보다 작다)"
  - ref: etingof-introduction-to-representation-theory
    loc: "1장, Problem 1.49 (e) (p.18) — 문제 '표수가 2 인 체에서 자리 바꾸기'와 같은 대상(대칭·교대 텐서를 s(T) = ±T 인 텐서로 보는 것에 표수 0 을 가정한다)"
  - ref: etingof-introduction-to-representation-theory
    loc: "1장, Problem 1.49 (f) (p.18) — 문제 '자리 바꾸기를 곱한 사상의 대각합'의 2와 닿아 있는 대상(대칭·교대 거듭제곱 위의 대각합)"
added: 2026-12-20
---

:::exercise[세 범함수가 쌍대기저가 되는 기저]
$F$가 체이고 $e_1, e_2, e_3$이 $F^3$의 표준기저이며, $e_k^\vee$는 [[dual-space|쌍대공간과 쌍대기저]]의 쌍대기저이다. 세 범함수
$$
\begin{aligned}
f_1 &= e_1^\vee + e_2^\vee, \\
f_2 &= e_2^\vee + e_3^\vee, \\
f_3 &= e_1^\vee + e_3^\vee
\end{aligned}
$$
을 생각한다.

1. $F = \mathbb{Q}$라 하자. 모든 $j, k$에서 $f_j(b_k)$가 $j = k$일 때 $1$, 아닐 때 $0$인 $b_1, b_2, b_3 \in \mathbb{Q}^3$을 구하고, $b_1, b_2, b_3$이 $\mathbb{Q}^3$의 기저이며 그 쌍대기저가 $f_1, f_2, f_3$임을 보여라.
2. 1에서 $e_1^\vee$를 $f_1, f_2, f_3$의 일차결합으로 나타내라.
3. $F = \mathbb{Z}_2$이면 $\mathbb{Z}_2^3$의 어떤 기저의 쌍대기저도 $f_1, f_2, f_3$이 아님을 보여라.
:::

:::solution
1. [[dual-space|쌍대공간과 쌍대기저]]의 (6)에 의해 $x = (x_1, x_2, x_3)$에서 $f_1(x) = x_1 + x_2$, $f_2(x) = x_2 + x_3$, $f_3(x) = x_1 + x_3$이다. 세 식을 풀어
   $$
   \begin{aligned}
   b_1 &= (\tfrac{1}{2}, \tfrac{1}{2}, -\tfrac{1}{2}), \\
   b_2 &= (-\tfrac{1}{2}, \tfrac{1}{2}, \tfrac{1}{2}), \\
   b_3 &= (\tfrac{1}{2}, -\tfrac{1}{2}, \tfrac{1}{2})
   \end{aligned}
   $$
   로 두면, 예를 들어 $f_1(b_1) = \tfrac{1}{2} + \tfrac{1}{2} = 1$, $f_2(b_1) = \tfrac{1}{2} - \tfrac{1}{2} = 0$, $f_3(b_1) = \tfrac{1}{2} - \tfrac{1}{2} = 0$이고, $b_2$, $b_3$에서도 아홉 값이 요구대로 나온다.

   $\alpha_1 b_1 + \alpha_2 b_2 + \alpha_3 b_3 = 0$이면 양쪽에 선형인 $f_j$를 대어 $\alpha_j = 0$을 얻으므로 이 열은 일차독립이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{Q}} \mathbb{Q}^3 = 3$이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $b_1, b_2, b_3$은 기저이다. 그러면 쌍대공간과 쌍대기저의 (2)의 (iv)에 의해 $f_k = b_k^\vee$이다.

2. 쌍대공간과 쌍대기저의 (2)의 (ii)에 의해 $e_1^\vee = \sum_{k=1}^{3} e_1^\vee(b_k)\, b_k^\vee$이고 $e_1^\vee(b_k)$는 $b_k$의 첫 좌표이므로
   $$
   e_1^\vee = \tfrac{1}{2} f_1 - \tfrac{1}{2} f_2 + \tfrac{1}{2} f_3
   $$
   이다. 검산: $x$에서 $\tfrac{1}{2}(x_1 + x_2) - \tfrac{1}{2}(x_2 + x_3) + \tfrac{1}{2}(x_1 + x_3) = x_1$이다.

3. $\mathbb{Z}_2$는 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)의 체이고 $[1] + [1] = [0]$이다. 따라서 모든 $x$에서
   $$
   \begin{aligned}
   &(f_1 + f_2 + f_3)(x) \\
   &\quad = (x_1 + x_1) + (x_2 + x_2) \\
   &\qquad + (x_3 + x_3) \\
   &\quad = 0
   \end{aligned}
   $$
   이고, $f_1 + f_2 + f_3$은 영사상이다. 어떤 기저 $b_1, b_2, b_3$의 쌍대기저가 $f_1, f_2, f_3$이라면 쌍대공간과 쌍대기저의 (2)의 (ii)에 의해 $f_1, f_2, f_3$은 $(\mathbb{Z}_2^3)^\vee$의 기저, 특히 일차독립인데, 계수가 모두 $[1]$인 일차결합이 영사상이므로 어긋난다. 1에서 쓴 $\tfrac{1}{2}$이 $\mathbb{Z}_2$에는 없다는 것이 이 차이의 출발점이다.
:::

:::exercise[전사와 쌍대사상의 단사]
$F$가 체이고 $V$, $W$가 $F$ 위의 유한차원 벡터공간이며 $T : V \to W$가 선형사상이다. $T^\vee : W^\vee \to V^\vee$는 [[dual-map|쌍대사상]]의 것이다.

1. $T$가 전사인 것은 정확히 $T^\vee$가 단사일 때임을 보여라.
2. $T$가 단사인 것은 정확히 $T^\vee$가 전사일 때임을 보여라.
:::

:::solution
1. ($\Rightarrow$) $T^\vee(g) = g \circ T$가 영사상이면 모든 $v$에서 $g(Tv) = 0$이고, $T$가 전사이므로 모든 $w \in W$에서 $g(w) = 0$, 곧 $g = o$이다. 선형사상의 핵이 $\{o\}$이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $T^\vee$는 단사이다.

   ($\Leftarrow$) $T$가 전사가 아니라고 하자. 체 위의 선형사상과 핵의 (2)에 의해 $\operatorname{Ran} T$는 $W$의 부분공간이고 $\operatorname{Ran} T \ne W$이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $\operatorname{Ran} T$는 유한차원이므로 그 기저 $c_1, \dots, c_r$($r = 0$이면 빈 열)을 잡고, 같은 항목의 (2)로 이것을 $W$의 기저 $c_1, \dots, c_m$으로 늘린다. $r = m$이면 $c_1, \dots, c_r$이 $W$를 생성해 $\operatorname{Ran} T = W$가 되므로 $r < m$이다. $g = c_m^\vee$라 하면 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (i)에 의해 $g(c_m) = 1$이어서 $g \ne o$이고, $g(c_k) = 0$($k \le r$)이므로 $g$는 $\operatorname{Ran} T$ 위에서 $0$이다. 그러면 모든 $v$에서 $T^\vee(g)(v) = g(Tv) = 0$이므로 $T^\vee(g) = o = T^\vee(o)$이고 $T^\vee$는 단사가 아니다.

2. 1을 $T^\vee : W^\vee \to V^\vee$에 쓰면 $T^\vee$가 전사인 것은 정확히 $T^{\vee\vee} : V^{\vee\vee} \to W^{\vee\vee}$가 단사일 때이다. 쌍대사상의 (6)에 의해 $T^{\vee\vee} \circ \eta_V = \eta_W \circ T$이고, 쌍대공간과 쌍대기저의 (5)의 (ii)에 의해 $\eta_V$, $\eta_W$는 동형사상이므로
   $$
   \begin{aligned}
   T &= \eta_W^{-1} \circ T^{\vee\vee} \circ \eta_V, \\
   T^{\vee\vee} &= \eta_W \circ T \circ \eta_V^{-1}
   \end{aligned}
   $$
   이다. 단사인 사상과 전단사의 합성은 단사이므로, 첫 식에서 $T^{\vee\vee}$가 단사이면 $T$가 단사이고, 둘째 식에서 $T$가 단사이면 $T^{\vee\vee}$가 단사이다. 두 동치를 이으면 된다.

   경계: $V = \{0_V\}$이면 $T$는 단사이고 $V^\vee = \{o\}$이므로 $T^\vee$는 전사이다. $W = \{0_W\}$이면 $T$는 전사이고 $W^\vee = \{o\}$이므로 $T^\vee$는 단사이다. 둘 다 위의 동치와 맞는다.
:::

:::exercise[V^∨ ⊗ W 의 순수 텐서와 상의 차원]
$F$가 체이고 $V$, $W$가 $F$ 위의 유한차원 벡터공간이며 $\kappa = \kappa_{V,W} : V^\vee \otimes W \to L(V, W)$는 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (1)의 동형사상이다. $B \in V^\vee \otimes W$가 어떤 $f \in V^\vee$, $w \in W$에 대하여 $B = f \otimes w$이면 $B$를 순수 텐서라 하자.

1. $B$가 순수 텐서인 것은 정확히 $\dim_F \operatorname{Ran} \kappa(B) \le 1$일 때임을 보여라.
2. $V = \mathbb{Q}^2$, $W = \mathbb{Q}^3$이고 $e_1, e_2$가 $\mathbb{Q}^2$의 표준기저일 때
   $$
   \begin{aligned}
   B_1 &= e_1^\vee \otimes (1, 2, 0) \\
   &\quad + e_2^\vee \otimes (2, 4, 0), \\
   B_2 &= e_1^\vee \otimes (1, 2, 0) \\
   &\quad + e_2^\vee \otimes (0, 1, 1)
   \end{aligned}
   $$
   가 각각 순수 텐서인지 판정하고, 순수 텐서이면 $f \otimes w$ 꼴로 써라.
:::

:::solution
1. ($\Rightarrow$) $B = f \otimes w$이면 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (1)의 (i)에 의해 모든 $v$에서 $\kappa(B)(v) = f(v)\,w$이므로 $\operatorname{Ran} \kappa(B) \subseteq \operatorname{span}_F(w)$이다. $\operatorname{span}_F(w)$는 길이 $1$인 열로 생성되므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)에 의해 차원이 $1$ 이하이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $\dim_F \operatorname{Ran} \kappa(B) \le 1$이다.

   ($\Leftarrow$) $\operatorname{Ran} \kappa(B) = \{0_W\}$이면 $\kappa(B) = o$이고, [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (1)에 의해 $o \otimes w = 0$이므로 $\kappa$가 단사라는 것(텐서곱과 선형사상의 공간의 (1)의 (iii))에서 $B = 0 = o \otimes w$이다($w$는 아무것이나). $\dim_F \operatorname{Ran} \kappa(B) = 1$이면 그 기저 $w$ 하나를 잡는다. $w \ne 0_W$이므로 $v$마다 $\kappa(B)(v) = c\,w$인 $c \in F$가 하나뿐이고, 그 $c$를 $f(v)$로 둔다. $\kappa(B)$가 선형이고 계수가 하나뿐이므로 $f(v + v') = f(v) + f(v')$, $f(\alpha v) = \alpha f(v)$이어서 $f \in V^\vee$이다. 그러면 모든 $v$에서 $\kappa(f \otimes w)(v) = f(v)\,w = \kappa(B)(v)$이고, $\kappa$가 단사이므로 $B = f \otimes w$이다.

2. $\kappa$는 선형이므로 텐서곱과 선형사상의 공간의 (1)의 (i)에 의해 $\kappa(B_1)(v) = e_1^\vee(v)(1, 2, 0) + e_2^\vee(v)(2, 4, 0)$이고, 특히
   $$
   \begin{aligned}
   \kappa(B_1)(e_1) &= (1, 2, 0), \\
   \kappa(B_1)(e_2) &= (2, 4, 0)
   \end{aligned}
   $$
   이다. $e_1, e_2$가 $V$를 생성하므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $\operatorname{Ran} \kappa(B_1) = \operatorname{span}((1, 2, 0), (2, 4, 0)) = \operatorname{span}((1, 2, 0))$이고 차원은 $1$이다. 따라서 $B_1$은 순수 텐서이다. 실제로 벡터공간의 텐서곱의 (1)에 의해
   $$
   \begin{aligned}
   B_1 &= e_1^\vee \otimes (1, 2, 0) \\
   &\quad + 2\,(e_2^\vee \otimes (1, 2, 0)) \\
   &= (e_1^\vee + 2e_2^\vee) \otimes (1, 2, 0)
   \end{aligned}
   $$
   이다.

   $\kappa(B_2)(e_1) = (1, 2, 0)$, $\kappa(B_2)(e_2) = (0, 1, 1)$이다. $\alpha(1, 2, 0) + \beta(0, 1, 1) = 0$이면 첫 좌표에서 $\alpha = 0$, 셋째 좌표에서 $\beta = 0$이므로 이 둘은 일차독립이고, $\operatorname{Ran} \kappa(B_2)$의 차원은 $2$이다(기저로 늘리기와 줄이기의 (3)). 1에 의해 $B_2$는 순수 텐서가 아니다.
:::

:::exercise[자리 바꾸기를 곱한 사상의 대각합]
$F$가 체이고 $V$가 $F$ 위의 벡터공간이며 $\dim_F V = n$이다. $s = s_{V,V}$는 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)의 자리 바꾸기이고, 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

1. $P, Q \in L(V, V)$이면 $\operatorname{tr}\bigl(s \circ (P \otimes Q)\bigr) = \operatorname{tr}(Q \circ P)$임을 보여라.
2. $F = \mathbb{C}$라 하자. 1과 [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 (2)로부터 $\dim_{\mathbb{C}} \operatorname{Sym}^2 V - \dim_{\mathbb{C}} \wedge^2 V = n$을 얻고, 두 차원을 구하라.
:::

:::solution
1. $n = 0$이면 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $V \otimes V = \{0\}$이고 $V = \{0_V\}$이므로 양쪽 모두 영공간 위의 사상의 대각합 $0$이다. $n \ge 1$이고 $b_1, \dots, b_n$이 $V$의 기저라 하자.

   [[dual-map|쌍대사상]]의 (4)의 (i)에 의해 $L \in L(U, U)$와 $U$의 기저 $u_1, \dots, u_p$에서 $[L]$의 $k$번째 대각성분은 $u_k^\vee(L u_k)$이므로 $\operatorname{tr} L = \sum_k u_k^\vee(L u_k)$이다. 벡터공간의 텐서곱의 (2)의 (iii)에 의해 $V \otimes V$의 기저 $b_i \otimes b_j$에 관한 좌표 범함수는 $B$에서의 값이 $B(b_i^\vee, b_j^\vee)$인 함수이므로, $T = s \circ (P \otimes Q)$에 대하여 ([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)과 (9)로 나열을 순서쌍의 반복 합으로 바꾸어)
   $$
   \operatorname{tr} T = \sum_{i=1}^{n} \sum_{j=1}^{n} T(b_i \otimes b_j)(b_i^\vee, b_j^\vee)
   $$
   이다. 텐서곱과 선형사상의 공간의 (2)와 [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (1)의 (i)에 의해
   $$
   \begin{aligned}
   &T(b_i \otimes b_j)(b_i^\vee, b_j^\vee) \\
   &\quad = (Pb_i \otimes Qb_j)(b_j^\vee, b_i^\vee) \\
   &\quad = b_j^\vee(Pb_i)\; b_i^\vee(Qb_j)
   \end{aligned}
   $$
   이다. $j$에 대해 먼저 더하면, $b_i^\vee \circ Q$가 선형이고 [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (iii)에 의해 $\sum_j b_j^\vee(Pb_i)\, b_j = Pb_i$이므로
   $$
   \sum_{j=1}^{n} b_j^\vee(Pb_i)\, b_i^\vee(Qb_j) = b_i^\vee(QPb_i)
   $$
   이다. $i$에 대해 더하면 $\operatorname{tr} T = \sum_i b_i^\vee\bigl((Q \circ P) b_i\bigr) = \operatorname{tr}(Q \circ P)$이다. $P = Q$로 두면 대칭 텐서와 교대 텐서의 (6)이 된다.

2. 1에 $P = Q = i_V$를 넣으면 선형사상의 텐서곱과 그 대각합의 (2)에 의해 $s \circ (i_V \otimes i_V) = s$이므로 $\operatorname{tr} s = \operatorname{tr} i_V = n \cdot 1$이다(체 위의 선형사상의 대각합의 (3)의 (iii)). 대칭 텐서와 교대 텐서의 (1)의 (iii)과 (2)에 의해 $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 부분공간이고 교집합이 $\{0\}$이며, 모든 $B$가 $B_+ + B_-$로 쓰이므로 합이 $V \otimes V$이다. $s$는 $\operatorname{Sym}^2 V$의 원소를 그대로 두고 $\wedge^2 V$의 원소에 $-1$을 곱하므로 두 부분공간은 $s$-불변이고, 체 위의 선형사상의 대각합의 (5)의 (i)과 (3)의 (iii)에 의해 $p = \dim \operatorname{Sym}^2 V$, $q = \dim \wedge^2 V$로 두면
   $$
   \begin{aligned}
   \operatorname{tr} s &= p \cdot 1 + q \cdot (-1) = p - q, \\
   p + q &= \dim_{\mathbb{C}}(V \otimes V) = n^2
   \end{aligned}
   $$
   이다(뒤의 것은 같은 (5)의 (i)과 벡터공간의 텐서곱의 (2)의 (iv)). 따라서 $p - q = n$, $p + q = n^2$이고 $p = \tfrac{n(n+1)}{2}$, $q = \tfrac{n(n-1)}{2}$이다. 대칭 텐서와 교대 텐서의 (4)의 (iii)과 같은 값을 기저를 세지 않고 얻었다. $n = 0, 1$이면 $q = 0$이다.
:::

:::exercise[표준 쌍선형 형식이 텐서곱에서 나가는 사상]
$F$가 체이고 $n \ge 1$이며 $e_1, \dots, e_n$은 $F^n$의 표준기저이다. $\beta : F^n \times F^n \to F$를 $\beta(v, w) = \sum_{k=1}^{n} v_k w_k$로 둔다. $s = s_{F^n, F^n}$이다.

1. $\beta$가 [[bilinear-map-over-a-field|쌍선형사상]]임을 보이고, [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (1)의 $T_\beta$가 $T_\beta(B) = \sum_{k=1}^{n} B(e_k^\vee, e_k^\vee)$임을 보여라.
2. $T_\beta \circ s = T_\beta$임을 보이고, $\dim_F \operatorname{Ker} T_\beta$를 구하라.
3. $F = \mathbb{C}$이면 $\wedge^2 \mathbb{C}^n \subseteq \operatorname{Ker} T_\beta$임을 보여라. $F = \mathbb{Z}_2$이면 $s(B) = -B$인데 $T_\beta(B) \ne 0$인 $B$가 있음을 보여라.
:::

:::solution
1. $v$를 고정하면 $w$에서의 값이 $\sum_k v_k w_k$인 함수는 [[dual-space|쌍대공간과 쌍대기저]]의 (6)에 의해 $\sum_k v_k e_k^\vee$이므로 선형이고, $w$를 고정해도 같다. 텐서곱의 보편 성질의 (1)에 의해
   $$
   \begin{aligned}
   &T_\beta(B) \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{n} B(e_i^\vee, e_j^\vee)\, \beta(e_i, e_j)
   \end{aligned}
   $$
   이고, $\beta(e_i, e_j)$는 $i = j$일 때 $1$, 아닐 때 $0$이므로 $j$에 대한 합에서 한 항만 남는다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)).

2. $T_\beta \circ s$와 $T_\beta$는 둘 다 선형이고, [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)에 의해
   $$
   \begin{aligned}
   T_\beta(s(e_i \otimes e_j)) &= T_\beta(e_j \otimes e_i) \\
   &= \beta(e_j, e_i)
   \end{aligned}
   $$
   인데 이것은 $\beta(e_i, e_j)$와 같다. 텐서곱의 보편 성질의 (4)에 의해 $T_\beta \circ s = T_\beta$이다.

   $T_\beta(e_1 \otimes e_1) = 1$이므로 $T_\beta \ne o$이고, $\alpha \in F$에서 $T_\beta(\alpha(e_1 \otimes e_1)) = \alpha$이므로 $T_\beta$는 전사, 곧 $\operatorname{rank} T_\beta = 1$이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)과 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $\dim_F \operatorname{Ker} T_\beta = n^2 - 1$이다. $n = 1$이면 $\operatorname{Ker} T_\beta = \{0\}$이다.

3. $F = \mathbb{C}$이고 $B \in \wedge^2 \mathbb{C}^n$이면 $s(B) = -B$이므로 2에 의해
   $$
   T_\beta(B) = T_\beta(s(B)) = -T_\beta(B)
   $$
   이고 $2\,T_\beta(B) = 0$이다. $\mathbb{C}$에서 $2 \ne 0$이므로 $T_\beta(B) = 0$이다.

   $F = \mathbb{Z}_2$([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3))이면 $-[1] = [1]$이므로 모든 $B$에서 $-B = B$이다. $B = e_1 \otimes e_1$이면 $s(B) = B = -B$인데 $T_\beta(B) = 1 \ne 0$이다. 위의 논법에서 $2\,T_\beta(B) = 0$으로부터 $T_\beta(B) = 0$을 끌어내는 단계가 $2$로 나누는 단계이고, $\mathbb{Z}_2$에서는 $2 = 0$이어서 이 단계가 무너진다.
:::

:::exercise[표수가 2 인 체에서 자리 바꾸기]
$V = \mathbb{Z}_2^2$이고 $e_1, e_2$가 그 표준기저이며 $s = s_{V,V}$이다.
$$
\begin{aligned}
S &= \{B \in V \otimes V : s(B) = B\}, \\
A &= \{B \in V \otimes V : s(B) = -B\}
\end{aligned}
$$
로 둔다.

1. $S = A$임을 보이고, $S$의 기저와 원소의 개수를 구하라.
2. $S + A \ne V \otimes V$이고 $S \cap A \ne \{0\}$임을 보여라. [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 (2)의 증명에서 어느 단계가 쓰이지 못하는지 말하라.
:::

:::solution
1. $\mathbb{Z}_2$에서 $[1] + [1] = [0]$이므로 모든 $B$에서 $B + B = ([1] + [1])B = 0$, 곧 $-B = B$이다. 따라서 두 조건 $s(B) = B$와 $s(B) = -B$는 같은 조건이고 $S = A$이다.

   $B \in V \otimes V$이고 $c_{i,j} = B(e_i^\vee, e_j^\vee)$라 하면 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (i)에 의해 $B = \sum_{i,j} c_{i,j}\,(e_i \otimes e_j)$이다. [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)에 의해 $s(B)(e_i^\vee, e_j^\vee) = c_{j,i}$이므로, 벡터공간의 텐서곱의 (2)의 (ii)에 의해 $s(B) = B$인 것은 정확히 $c_{1,2} = c_{2,1}$일 때이다. 따라서
   $$
   \begin{gathered}
   e_1 \otimes e_1, \quad e_2 \otimes e_2, \\
   e_1 \otimes e_2 + e_2 \otimes e_1
   \end{gathered}
   $$
   은 $S$를 생성하고, 이 셋의 일차결합의 계수는 벡터공간의 텐서곱의 (2)의 (ii)에 의해 $c_{1,1}$, $c_{2,2}$, $c_{1,2}$로 읽히므로 일차독립이어서 $S$의 기저이다. $S$의 원소는 세 계수를 $\mathbb{Z}_2$에서 고르는 것으로 하나씩 정해지므로 $2^3 = 8$개이다.

2. $S + A = S$이고 $e_1 \otimes e_2$는 $c_{1,2} = 1 \ne 0 = c_{2,1}$이므로 $S$에 없다. 따라서 $S + A \ne V \otimes V$이다. 또 $S \cap A = S$는 $e_1 \otimes e_1 \ne 0$을 품는다.

   대칭 텐서와 교대 텐서의 (2)는 $B_\pm = \tfrac{1}{2}(B \pm s(B))$로 나누고, 교집합이 $\{0\}$인 것은 $s(B) = B = -B$에서 $2B = 0$, 곧 $B = 0$을 얻는다. 두 단계 모두 $2$의 역원을 쓰는데 $\mathbb{Z}_2$에서는 $2 = 0$이어서 역원이 없다. 그 항목이 $\mathbb{C}$에서만 진술하는 까닭이다.
:::
