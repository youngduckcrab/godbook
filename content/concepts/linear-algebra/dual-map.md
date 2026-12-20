---
title: 쌍대사상
title_en: Dual Map
aliases: [쌍대사상, 쌍대 사상, 전치사상, dual map, transpose of a linear map, dual linear map, T^∨]
kind: definition
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: "체 F 위의 선형사상 T : V → W 의 쌍대사상 T^∨ : W^∨ → V^∨ 는 범함수 g 를 합성 g ∘ T 로 보내는 선형사상이다. T 에서 T^∨ 로 가는 대응은 선형이고 합성의 순서를 뒤집으며((S ∘ T)^∨ = T^∨ ∘ S^∨), 쌍대기저에 관한 T^∨ 의 행렬은 T 의 행렬의 전치행렬이다. 그래서 tr T^∨ = tr T 이고, 이중 쌍대 사상과 T^∨∨ 는 T 와 맞물린다."
requires: [function, function-composition, inverse-function, field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrix-in-bases-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, dual-space]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 1.3.1 의 Remark 1.5(p.222); 3절 Adjoint (dual) transformations and transpose, 3.1 Dual (adjoint) transformation, Definition 3.1(p.227), 3.1.1(p.228), 3.1.2 의 (3.1)과 Remark 3.2(p.228–229), 3.1.3 A coordinate-free way to define the dual transformation(p.229–230); 3.2 의 Theorem 3.7 의 증명(p.231); Exercises 3.1(p.231)"
    checked: original
    note: "출처 Definition 3.1 은 A : X → Y 의 쌍대(adjoint) A′ : Y′ → X′ 를 모든 x, y′ 에서 ⟨Ax, y′⟩ = ⟨x, A′y′⟩ 인 사상으로 정의하고, 여기서 ⟨x, f⟩ 는 f(x) 의 표기이다(p.227 각주 4 는 이 표기가 '표준과는 거리가 멀다'고 적는다). 곧 A′y′ = y′ ∘ A 이고 이 항목의 T^∨ 와 같다. 이 사이트는 ⟨·, ·⟩ 를 내적에 쓰므로 짝 기호를 쓰지 않고 g(Tv) 로 쓰며, 기호는 A′ 대신 T^∨ 이다. 이름도 '수반'은 내적공간의 T* 에 쓰이므로 '쌍대사상'만 쓴다. 출처는 F^n 에서 행렬로 존재와 유일성을 보이고(3.1.1, 그 과정에서 이 논의가 아무 체에서 된다고 적는다), 일반 공간은 쌍대기저의 좌표로 옮긴다(3.1.2). 3.1.3 은 y′ ∘ A 가 선형 범함수이고 y′ 에 대해 선형임을 기저 없이 보이며, 이 항목의 (1)의 증명은 그 길과 같다. (4)의 (i)은 출처 Remark 1.5 의 a_{k,j} = b′_k(Ta_j) 이고, (4)의 (ii)는 출처의 (3.1) [A′]_{A′,B′} = ([A]_{B,A})ᵀ 이다. 출처는 (3.1)을 F^n 의 경우로 줄여서 얻는다. 이 항목은 (4)의 (i)과 쌍대기저의 좌표로 직접 보인다. 출처 Theorem 3.7 의 증명은 '(A′)′ = A 라는 자명한 사실'을 쓰는데, 이것은 출처가 V 와 V″ 를 같은 것으로 볼 때의 말이고, 이 사이트에서는 (6)의 η_W ∘ T = T^∨∨ ∘ η_V 가 그 내용이다. 출처 연습문제 3.1(모든 x, y′ 에서 ⟨Tx, y′⟩ = ⟨T₁x, y′⟩ 이면 T = T₁)은 이 항목의 확인 질문 'V, W가 유한차원이고 S^∨ = T^∨이면 S = T인가?'와 같은 발상이고, 출처의 힌트(Lemma 1.3 을 쓴다)는 그 확인 질문의 둘째 풀이(쌍대공간 항목의 (4)를 쓴다)와 같은 길이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.3 Adjoint Representation, T*(f)(v) = f(T(v)) 의 정의, Exercise 7.3, 쌍대 표현의 정의(p.32)"
    checked: original
    note: "출처는 V 에서 V 로의 선형사상 T 에 대해 T*(f)(v) = f(T(v)) 로 T* : V* → V* 를 정의하고 'dual or adjoint of T' 라 부른다(같은 공간 사이의 사상만). 이 항목은 V 에서 W 로의 사상에 정의한다. Exercise 7.3 은 쌍대기저에 관한 T* 의 행렬이 전치행렬임을 보이라는 문제이고 이 항목의 (4)의 (ii)이다. 출처는 쌍대 표현을 ρ*(g) = ρ(g⁻¹)* 로 정의하면서 '역원은 ρ* 를 군 준동형으로 만들려고 강요된다'고 적는다. 그 까닭이 이 항목의 (2)의 순서 바뀜 (S ∘ T)^∨ = T^∨ ∘ S^∨ 이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $U$, $V$, $W$는 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, $L(V, W)$와 그 연산, 영사상 $o$, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 쌍대공간 $V^\vee$, 쌍대기저 $\mathcal{B}^\vee$, 이중 쌍대 사상 $\eta_V$는 [[dual-space|쌍대공간과 쌍대기저]]의 것이고, $V^{\vee\vee} = (V^\vee)^\vee$이다. 기저에 관한 행렬 $[T]_{\mathcal{C}\mathcal{B}}$, $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]], 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 대각합은 [[trace-over-a-field|체 위의 대각합]]과 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

**쌍대사상.** $T \in L(V, W)$이면, $g \in W^\vee$에서의 값이 [[function-composition|합성]] $g \circ T$인 함수 $W^\vee \to V^\vee$를 $T^\vee$로 쓰고 $T$의 **쌍대사상**(dual map)이라 한다. 곧 모든 $g \in W^\vee$와 $v \in V$에서
$$
T^\vee(g)(v) = g(Tv)
$$
이다(아래 (1)이 $g \circ T \in V^\vee$임을 보인다). $T^\vee$의 쌍대사상 $(T^\vee)^\vee : V^{\vee\vee} \to W^{\vee\vee}$를 $T^{\vee\vee}$로 쓴다.

다음이 성립한다. 아래에서 $S, T \in L(V, W)$이고 $\alpha \in F$이다.

1. (선형성) $g \in W^\vee$이면 $g \circ T \in V^\vee$이고, $T^\vee \in L(W^\vee, V^\vee)$이다. 또
   $$
   \begin{aligned}
   (S + T)^\vee &= S^\vee + T^\vee, \\
   (\alpha T)^\vee &= \alpha\, T^\vee
   \end{aligned}
   $$
   이고 $o^\vee = o$이다. 곧 $T$에서의 값이 $T^\vee$인 함수 $L(V, W) \to L(W^\vee, V^\vee)$는 $F$-선형사상이다.
2. (항등과 합성) $i_V^\vee = i_{V^\vee}$이다. $R \in L(W, U)$이면 $(R \circ T)^\vee = T^\vee \circ R^\vee$이다.
3. (동형사상) $T$가 동형사상이면 $T^\vee$도 동형사상이고 $(T^\vee)^{-1} = (T^{-1})^\vee$이다.
4. (기저에 관한 행렬) $n$, $m$이 자연수이고 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저, $\mathcal{C} = c_1, \dots, c_m$이 $W$의 기저이며 $H = [T]_{\mathcal{C}\mathcal{B}}$라 하자.
   - (i) 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$에서 $H$의 $(j, k)$ 성분은 $c_j^\vee(Tb_k)$이다.
   - (ii) $[T^\vee]_{\mathcal{B}^\vee\mathcal{C}^\vee} = H^T$이다.
5. (대각합) $V$가 유한차원이고 $P \in L(V, V)$이면 $\operatorname{tr} P^\vee = \operatorname{tr} P$이다.
6. (이중 쌍대 사상과 맞물림) 모든 $v \in V$에서 $T^{\vee\vee}(\eta_V(v)) = \eta_W(Tv)$이다. 곧 $T^{\vee\vee} \circ \eta_V = \eta_W \circ T$이다. 따라서 $V$와 $W$가 유한차원이면 $T = \eta_W^{-1} \circ T^{\vee\vee} \circ \eta_V$이다.
:::

:::english
Let $F$ be a field and let $U$, $V$, $W$ be vector spaces over $F$; $V^{\vee\vee} = (V^\vee)^\vee$.

**Dual map.** For $T \in L(V, W)$, the function $W^\vee \to V^\vee$ whose value at $g \in W^\vee$ is the composite $g \circ T$ is written $T^\vee$ and called the **dual map** of $T$. That is, for all $g \in W^\vee$ and $v \in V$,
$$
T^\vee(g)(v) = g(Tv)
$$
((1) below shows that $g \circ T \in V^\vee$). The dual map $(T^\vee)^\vee : V^{\vee\vee} \to W^{\vee\vee}$ of $T^\vee$ is written $T^{\vee\vee}$.

The following hold, where $S, T \in L(V, W)$ and $\alpha \in F$.

1. (Linearity) If $g \in W^\vee$, then $g \circ T \in V^\vee$, and $T^\vee \in L(W^\vee, V^\vee)$. Moreover,
   $$
   \begin{aligned}
   (S + T)^\vee &= S^\vee + T^\vee, \\
   (\alpha T)^\vee &= \alpha\, T^\vee,
   \end{aligned}
   $$
   and $o^\vee = o$. That is, the function $L(V, W) \to L(W^\vee, V^\vee)$ whose value at $T$ is $T^\vee$ is $F$-linear.
2. (Identity and composition) $i_V^\vee = i_{V^\vee}$. If $R \in L(W, U)$, then $(R \circ T)^\vee = T^\vee \circ R^\vee$.
3. (Isomorphisms) If $T$ is an isomorphism, then so is $T^\vee$, and $(T^\vee)^{-1} = (T^{-1})^\vee$.
4. (Matrices with respect to bases) Let $n$, $m$ be natural numbers, let $\mathcal{B} = b_1, \dots, b_n$ be a basis of $V$ and $\mathcal{C} = c_1, \dots, c_m$ a basis of $W$, and let $H = [T]_{\mathcal{C}\mathcal{B}}$.
   - (i) For all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$, the $(j, k)$ entry of $H$ is $c_j^\vee(Tb_k)$.
   - (ii) $[T^\vee]_{\mathcal{B}^\vee\mathcal{C}^\vee} = H^T$.
5. (Trace) If $V$ is finite-dimensional and $P \in L(V, V)$, then $\operatorname{tr} P^\vee = \operatorname{tr} P$.
6. (Compatibility with the double dual maps) $T^{\vee\vee}(\eta_V(v)) = \eta_W(Tv)$ for all $v \in V$; that is, $T^{\vee\vee} \circ \eta_V = \eta_W \circ T$. Consequently, if $V$ and $W$ are finite-dimensional, then $T = \eta_W^{-1} \circ T^{\vee\vee} \circ \eta_V$.
:::

## 직관

$T : V \to W$가 있으면 $W$ 위의 측정 $g$를 $V$ 위의 측정으로 "끌어올" 수 있습니다. $V$의 벡터를 먼저 $T$로 보낸 뒤 $g$로 재면 됩니다. 이것이 $T^\vee(g) = g \circ T$입니다. 화살표의 방향이 거꾸로라는 점이 중요합니다. $T$는 $V$에서 $W$로 가지만 $T^\vee$는 $W^\vee$에서 $V^\vee$로 갑니다. 그래서 두 사상을 이어 붙이면 순서가 뒤집힙니다((2)). 먼저 $T$, 다음 $R$로 가는 사상 위의 측정을 끌어오려면 먼저 $R$을 지나 끌어오고 다음에 $T$를 지나 끌어와야 하기 때문입니다.

좌표로 보면 쌍대사상은 행렬을 전치한 것입니다((4)). $T$의 행렬의 $(j, k)$ 성분은 "$b_k$를 보낸 뒤 $j$번째 좌표를 읽은 값" $c_j^\vee(Tb_k)$이고, $T^\vee$는 바로 그 "좌표 읽기" $c_j^\vee$를 받아 $c_j^\vee \circ T$를 돌려주므로, 행과 열의 역할이 바뀝니다. 전치행렬의 대각합은 원래 행렬의 대각합과 같으므로 $\operatorname{tr} P^\vee = \operatorname{tr} P$입니다((5)).

## 증명

:::proof
**(1)** $g \in W^\vee$이면 $g$와 $T$가 선형사상이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $g \circ T : V \to F$는 선형사상, 곧 $V^\vee$의 원소이다. $g_1, g_2 \in W^\vee$, $\beta \in F$이면 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (i), (ii)에 의해
$$
\begin{aligned}
T^\vee(g_1 + g_2) &= (g_1 + g_2) \circ T \\
&= g_1 \circ T + g_2 \circ T, \\
T^\vee(\beta g_1) &= (\beta g_1) \circ T \\
&= \beta(g_1 \circ T)
\end{aligned}
$$
이므로 $T^\vee$는 선형사상이다. 같은 (2)의 (i), (ii)에 의해 모든 $g \in W^\vee$에서
$$
\begin{aligned}
(S + T)^\vee(g) &= g \circ (S + T) \\
&= g \circ S + g \circ T, \\
(\alpha T)^\vee(g) &= g \circ (\alpha T) = \alpha(g \circ T)
\end{aligned}
$$
이고, 오른쪽은 각각 $(S^\vee + T^\vee)(g)$와 $(\alpha T^\vee)(g)$이다(연산의 정의). 함수의 같음에 의해 $(S + T)^\vee = S^\vee + T^\vee$, $(\alpha T)^\vee = \alpha T^\vee$이다. 영사상: 모든 $g$와 $v$에서 $o^\vee(g)(v) = g(o\,v) = g(0_W) = 0$이므로 $o^\vee(g) = o$이고 $o^\vee = o$이다. 마지막 문장은 앞의 두 등식이 바로 그 함수의 선형성이라는 말이다.

**(2)** 모든 $f \in V^\vee$에서 $i_V^\vee(f) = f \circ i_V = f$이므로 $i_V^\vee = i_{V^\vee}$이다. $h \in U^\vee$이면 합성의 결합법칙([[function-composition|함수의 합성]])에 의해
$$
\begin{aligned}
(R \circ T)^\vee(h) &= h \circ (R \circ T) \\
&= (h \circ R) \circ T \\
&= T^\vee\bigl(R^\vee(h)\bigr)
\end{aligned}
$$
이므로 $(R \circ T)^\vee = T^\vee \circ R^\vee$이다.

**(3)** $T$가 동형사상이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $T^{-1} : W \to V$는 선형사상이고, [[inverse-function|역관계와 역함수]]에 의해 $T^{-1} \circ T = i_V$, $T \circ T^{-1} = i_W$이다. (2)에 의해
$$
\begin{aligned}
T^\vee \circ (T^{-1})^\vee &= (T^{-1} \circ T)^\vee = i_{V^\vee}, \\
(T^{-1})^\vee \circ T^\vee &= (T \circ T^{-1})^\vee = i_{W^\vee}
\end{aligned}
$$
이다. 양쪽 역함수가 있으므로 $T^\vee$는 전단사, 곧 동형사상이고 그 역함수는 $(T^{-1})^\vee$이다.

**(4)의 (i)** [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $Tb_k = \sum_{j=1}^{m} h_{j,k} c_j$이다. 곧 $\mathcal{C}$에 관한 $Tb_k$의 좌표는 $h_{1,k}, \dots, h_{m,k}$이고, 쌍대기저의 정의에 의해 $c_j^\vee(Tb_k) = h_{j,k}$이다.

**(4)의 (ii)** [[dual-space|쌍대공간과 쌍대기저]]의 (2)의 (ii)에 의해 $\mathcal{B}^\vee$는 길이 $n$인 $V^\vee$의 기저, $\mathcal{C}^\vee$는 길이 $m$인 $W^\vee$의 기저이므로 $[T^\vee]_{\mathcal{B}^\vee\mathcal{C}^\vee}$는 $n \times m$ 행렬이다. $j \in \{1, \dots, m\}$을 고정하자. 같은 (2)의 (ii)에 의해 $T^\vee(c_j^\vee) = c_j^\vee \circ T$의 $\mathcal{B}^\vee$에 관한 좌표는
$$
(c_j^\vee \circ T)(b_k) = c_j^\vee(Tb_k) = h_{j,k}
$$
($k = 1, \dots, n$)이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $[T^\vee]_{\mathcal{B}^\vee\mathcal{C}^\vee}$의 $j$번째 열은 이 좌표이므로 그 $(k, j)$ 성분은 $h_{j,k}$이다. 전치행렬의 정의에 의해 이것은 $H^T$의 $(k, j)$ 성분이다. 모든 성분이 같으므로 $[T^\vee]_{\mathcal{B}^\vee\mathcal{C}^\vee} = H^T$이다.

**(5)** $\dim_F V = 0$이면 [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $\dim_F V^\vee = 0$이고, [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 정의에 의해 $\operatorname{tr} P^\vee = 0 = \operatorname{tr} P$이다. $\dim_F V = n \ge 1$이면 길이 $n$인 기저 $\mathcal{B}$를 잡는다([[dimension-over-a-field|체 위의 차원]]의 (4)). $\mathcal{B}^\vee$는 길이 $n$인 $V^\vee$의 기저이고 $\dim_F V^\vee = n \ge 1$이다. 대각합의 정의와 (4)의 (ii)($W = V$, $\mathcal{C} = \mathcal{B}$)와 [[trace-over-a-field|체 위의 대각합]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{tr} P^\vee &= \operatorname{tr}\, [P^\vee]_{\mathcal{B}^\vee\mathcal{B}^\vee} \\
&= \operatorname{tr}\, \bigl([P]_{\mathcal{B}}\bigr)^T = \operatorname{tr}\, [P]_{\mathcal{B}} \\
&= \operatorname{tr} P
\end{aligned}
$$
이다.

**(6)** $v \in V$이고 $g \in W^\vee$이면 쌍대사상과 $\eta$의 정의에 의해
$$
\begin{aligned}
&T^{\vee\vee}(\eta_V(v))(g) \\
&\quad = \bigl(\eta_V(v) \circ T^\vee\bigr)(g) \\
&\quad = \eta_V(v)(g \circ T) \\
&\quad = g(Tv) = \eta_W(Tv)(g)
\end{aligned}
$$
이다. 함수의 같음에 의해 $T^{\vee\vee}(\eta_V(v)) = \eta_W(Tv)$이다. $V$와 $W$가 유한차원이면 [[dual-space|쌍대공간과 쌍대기저]]의 (5)의 (ii)에 의해 $\eta_W$는 동형사상이므로, 이 등식의 양쪽에 $\eta_W^{-1}$를 합성하면 모든 $v$에서 $\eta_W^{-1}\bigl(T^{\vee\vee}(\eta_V(v))\bigr) = Tv$이다.
:::

## 예시와 반례

:::example[ℚ² 의 밀기 사상과 그 쌍대]
$T : \mathbb{Q}^2 \to \mathbb{Q}^2$, $T(x_1, x_2) = (x_1 + x_2, x_2)$라 하자. [[dual-space|쌍대공간과 쌍대기저]]의 (6)에 의해 $(e_1^\vee \circ T)(x) = x_1 + x_2$, $(e_2^\vee \circ T)(x) = x_2$이므로
$$
\begin{aligned}
T^\vee(e_1^\vee) &= e_1^\vee + e_2^\vee, \\
T^\vee(e_2^\vee) &= e_2^\vee
\end{aligned}
$$
이다. 표준기저 $\mathcal{E}$에 관해 $[T]_{\mathcal{E}}$의 행은 $(1, 1)$, $(0, 1)$이고, $[T^\vee]_{\mathcal{E}^\vee}$의 열은 위의 좌표 $(1, 1)$, $(0, 1)$이므로 그 행은 $(1, 0)$, $(1, 1)$이다. 둘은 서로의 전치행렬이다((4)의 (ii)). 두 행렬의 대각합은 모두 $2$이다.
:::

:::counterexample[쌍대를 취하면 합성의 순서가 바뀐다]
위의 $T$와 자리 바꾸기 $R(x_1, x_2) = (x_2, x_1)$을 쓰자. $(R \circ T)(x) = (x_2, x_1 + x_2)$이므로 $(R \circ T)^\vee(e_1^\vee)$는 $x$에서의 값이 $x_2$인 함수, 곧 $e_2^\vee$이다. 한편 $R^\vee(e_1^\vee) = e_1^\vee \circ R = e_2^\vee$이므로 $T^\vee(R^\vee(e_1^\vee)) = e_2^\vee$로 (2)와 맞지만, 순서를 바꾼
$$
\begin{aligned}
R^\vee\bigl(T^\vee(e_1^\vee)\bigr) &= (e_1^\vee + e_2^\vee) \circ R \\
&= e_2^\vee + e_1^\vee
\end{aligned}
$$
은 $e_2^\vee$와 다르다. 따라서 $(R \circ T)^\vee \ne R^\vee \circ T^\vee$이다.
:::

## 확인 질문

:::check[$\lambda \in F$이면 $(\lambda\, i_V)^\vee$는 무엇인가?]
(1)과 (2)에 의해 $(\lambda\, i_V)^\vee = \lambda\, i_V^\vee = \lambda\, i_{V^\vee}$이다. 특히 $o^\vee = o$는 $\lambda = 0$인 경우이다.
:::

:::check[$V$, $W$가 유한차원이고 $S^\vee = T^\vee$이면 $S = T$인가?]
그렇다. (6)에 의해 $S = \eta_W^{-1} \circ S^{\vee\vee} \circ \eta_V$이고 $T$도 같은 꼴인데, $S^\vee = T^\vee$이면 $S^{\vee\vee} = T^{\vee\vee}$이다. 직접 보아도 된다. 모든 $g \in W^\vee$와 $v$에서 $g(Sv) = g(Tv)$이므로 [[dual-space|쌍대공간과 쌍대기저]]의 (4)에 의해 $Sv = Tv$이다.
:::

:::check[$W = F$이고 $T = f \in V^\vee$이면 $T^\vee(i_F)$는 무엇인가?]
$i_F$는 $F$에서 $F$로의 선형사상이므로 $F^\vee$의 원소이고, $T^\vee(i_F) = i_F \circ f = f$이다.
:::
