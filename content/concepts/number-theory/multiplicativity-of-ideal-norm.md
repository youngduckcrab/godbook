---
title: 아이디얼의 노름의 곱셈성
title_en: Multiplicativity of the Ideal Norm
aliases: [아이디얼의 노름은 곱을 곱으로 보낸다, multiplicativity of the ideal norm, norm of a product of ideals]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: "이차 수체의 정수환 𝒪_d 의 영이 아닌 두 아이디얼 I, J 의 곱은 영이 아니고 그 노름은 [𝒪_d : IJ] = [𝒪_d : I][𝒪_d : J] 이다. 따라서 유한 개의 아이디얼의 곱과 거듭제곱의 노름은 노름의 곱과 거듭제곱이고, 0 이 아닌 원소 γ 에 대하여 [𝒪_d : γI] = |Nm_d(γ)|[𝒪_d : I] 이다. 증명은 IJ 와 그 켤레 아이디얼의 곱을 두 가지로 계산한다."
requires: [ring, integral-domain, finite-product, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, finite-products-in-a-commutative-ring, product-of-finitely-many-ideals, squarefree-integer-for-quadratic-fields, ring-of-integers-of-quadratic-field, norm-and-trace-in-quadratic-field, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, product-with-conjugate-ideal, cancellation-and-divisibility-of-ideals]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "5.1절, Lemma 5.1.2, p.62; 6.3절, Lemma 6.3.3, Proposition 6.3.4 와 그 증명, p.75, Example 6.3.5, p.75–76; 7.3절, Example 7.3.4, p.85"
    checked: original
    note: "Proposition 6.3.4 는 분수 아이디얼 I, J 에 대하여 Norm(IJ) = Norm(I) · Norm(J) 를 진술한다. 증명은 Lemma 6.3.3 으로 정수 아이디얼의 경우로 줄인 뒤, 서로소인 두 아이디얼에는 중국인의 나머지 정리를, 같은 소 아이디얼의 거듭제곱에는 몫 O_K/p^n 의 거듭제곱 사슬을 쓴다. 이 항목의 (1)이 정수 아이디얼의 경우이고, 증명은 다른 길이다. Lemma 6.3.3 은 a ∈ K 와 정수 아이디얼 I 에 대하여 Norm(aI) = |Norm_{K/ℚ}(a)| Norm(I) 를 진술한다. 이 항목의 (4)는 그 가운데 a 가 정수환의 원소인 경우이다. Example 6.3.5 는 Sage 로 ℚ(√5) 에서 노름이 5 인 I 와 289 인 J 의 곱의 노름이 1445 라고 계산한다. Example 7.3.4 는 ℚ(√−6) 에서 p₂p₃ ⊂ (√−6) 이고 두 쪽의 노름이 곱셈성에 의해 6 으로 같으므로 p₂p₃ = (√−6) 이라고 하고, 예시 'd = −5 에서 노름이 2 와 3 인 두 아이디얼의 곱'은 d = −5 에서 노름이 2 와 3 인 두 아이디얼의 곱이 노름 6 인 주 아이디얼임을 보인다. Lemma 5.1.2 는 서로소인 두 아이디얼에서 I ∩ J = IJ 라고 진술하고, 반례 'd = −5 에서 P ∩ P 와 P²' 는 서로소가 아닌 P, P 에서 교집합과 곱이 다른 경우이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The ideal norm 절, Lemma [Properties of the absolute norm] alg-NT/dedekind.tex:664–674, 그 뒤 문단 :675–676; The factoring algorithm 절, Example [Factoring $6$ in the integers of $\\QQ(\\sqrt{-5})$] :404–417, :449"
    checked: original
    note: "664–674행의 보조정리 (b)는 영이 아닌 아이디얼 𝔞, 𝔟 에 대하여 N(𝔞𝔟) = N(𝔞)N(𝔟) 를 진술하고, 675–676행은 이 성질들을 증명하지 않겠다고 하고, (a)는 앞에서 정수환이 데데킨트 정역임을 보일 때 이미 했다고 덧붙인다. 이 항목의 (1)이 그 (b)이다. 404–417행의 예는 ℤ[√−5] 에서 (1 + √−5) = 𝔭𝔮₁ 이라 적고 449행은 𝔭𝔮₁ 의 계산을 𝔮₁𝔮₂ 와 같은 방법으로 하라고 남긴다. 예시 'd = −5 에서 노름이 2 와 3 인 두 아이디얼의 곱'은 그 계산을 생성원으로 한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 켤레 아이디얼과의 곱의 증명을 통독하고 출처 인용을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
정수환 $\mathcal{O}_d$와 $\operatorname{Nm}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼은 [[ideal|아이디얼]]의 것, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이며, 아이디얼의 열의 곱 $I_1 \cdots I_r$과 거듭제곱 $I^k$는 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이다. 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것이고, $\gamma I = \{\gamma x : x \in I\}$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이며, "아이디얼이 아이디얼을 나눈다"는 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 것이다. 정수의 열의 곱과 빈 곱 $1$, 정수의 거듭제곱은 환 $\mathbb{Z}$에서 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

1. (두 아이디얼) $I$, $J$가 $\{0\}$이 아닌 아이디얼이면 $IJ \ne \{0\}$이고
   $$
   [\mathcal{O}_d : IJ] = [\mathcal{O}_d : I]\,[\mathcal{O}_d : J]
   $$
   이다.
2. (나눔과 노름) $I$, $J$, $L$이 $\{0\}$이 아닌 아이디얼이고 $J = IL$이면 $[\mathcal{O}_d : J] = [\mathcal{O}_d : I]\,[\mathcal{O}_d : L]$이다. 특히 $\{0\}$이 아닌 아이디얼 $I$가 $\{0\}$이 아닌 아이디얼 $J$를 나누면 $[\mathcal{O}_d : I] \mid [\mathcal{O}_d : J]$이다.
3. (유한 곱과 거듭제곱) $r$이 $0$ 이상인 정수이고 $I_1, \dots, I_r$이 $\{0\}$이 아닌 아이디얼의 열이면 $I_1 \cdots I_r \ne \{0\}$이고
   $$
   \begin{aligned}
   &[\mathcal{O}_d : I_1 \cdots I_r] \\
   &\quad = [\mathcal{O}_d : I_1] \cdots [\mathcal{O}_d : I_r]
   \end{aligned}
   $$
   이다($r = 0$이면 양쪽이 $1$이다). 특히 $\{0\}$이 아닌 아이디얼 $I$와 $0$ 이상인 정수 $k$에 대하여 $[\mathcal{O}_d : I^k] = [\mathcal{O}_d : I]^k$이다.
4. (원소를 곱한 아이디얼) $\gamma \in \mathcal{O}_d$이고 $\gamma \ne 0$이며 $I$가 $\{0\}$이 아닌 아이디얼이면 $\gamma I \ne \{0\}$이고
   $$
   [\mathcal{O}_d : \gamma I] = |\operatorname{Nm}_d(\gamma)|\,[\mathcal{O}_d : I]
   $$
   이다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$, products of ideals and finite products of ideals, the norm $[\mathcal{O}_d : I]$, $\gamma I$, and divisibility of ideals.

1. (Two ideals) If $I$, $J$ are nonzero ideals, then $IJ \ne \{0\}$ and $[\mathcal{O}_d : IJ] = [\mathcal{O}_d : I][\mathcal{O}_d : J]$.
2. (Divisibility and norm) If $I$, $J$, $L$ are nonzero ideals with $J = IL$, then $[\mathcal{O}_d : J] = [\mathcal{O}_d : I][\mathcal{O}_d : L]$. In particular, if a nonzero ideal $I$ divides a nonzero ideal $J$, then $[\mathcal{O}_d : I] \mid [\mathcal{O}_d : J]$.
3. (Finite products and powers) For a sequence $I_1, \dots, I_r$ ($r \ge 0$) of nonzero ideals, $I_1 \cdots I_r \ne \{0\}$ and $[\mathcal{O}_d : I_1 \cdots I_r] = [\mathcal{O}_d : I_1] \cdots [\mathcal{O}_d : I_r]$ (both sides are $1$ if $r = 0$). In particular $[\mathcal{O}_d : I^k] = [\mathcal{O}_d : I]^k$.
4. (Multiplying by an element) If $\gamma \ne 0$ and $I \ne \{0\}$, then $\gamma I \ne \{0\}$ and $[\mathcal{O}_d : \gamma I] = |\operatorname{Nm}_d(\gamma)|\,[\mathcal{O}_d : I]$.
:::

## 직관

아이디얼의 노름은 몫환의 원소의 개수라서, 곱의 노름이 노름의 곱이라는 것은 원소를 세어서는 바로 보이지 않습니다. 그 대신 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]이 노름을 주 아이디얼로 바꾸어 줍니다. $IJ$에 그 켤레 아이디얼을 곱하면 한편으로는 $\iota([\mathcal{O}_d : IJ])\mathcal{O}_d$이고, 다른 한편으로는 $I\,\sigma_d(I)$와 $J\,\sigma_d(J)$의 곱, 곧 $\iota([\mathcal{O}_d : I])\mathcal{O}_d$와 $\iota([\mathcal{O}_d : J])\mathcal{O}_d$의 곱입니다. 자연수가 생성하는 주 아이디얼은 그 자연수를 정하므로 두 수가 같습니다.

곱셈성은 아이디얼의 계산을 정수의 계산으로 옮깁니다. 노름이 소수인 아이디얼은 두 아이디얼의 곱으로 쪼갤 때 한쪽이 노름 $1$, 곧 $\mathcal{O}_d$일 수밖에 없고, 노름이 $6$인 아이디얼은 노름 $2$와 $3$인 아이디얼의 곱일 수 있습니다.

## 증명

:::idea
$IJ$와 그 켤레 아이디얼의 곱을 켤레와의 곱의 (1)로 한 번, 켤레 아이디얼의 (3)의 (iii)으로 인수를 다시 묶어 한 번 계산하고, 주 아이디얼의 노름의 (3)으로 두 자연수가 같다고 결론짓는다. (3)은 길이에 대한 귀납법이고, (4)는 $\gamma I = (\gamma\mathcal{O}_d)I$에 (1)을 쓴다.
:::

:::hint
$(IJ)\,\sigma_d(IJ) = \bigl(I\,\sigma_d(I)\bigr)\bigl(J\,\sigma_d(J)\bigr)$이다.
:::

:::proof
**쓰는 사실.** "곱의 (n)"은 [[product-of-ideals|아이디얼의 곱]]의 (n), "유한 곱의 (n)"은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (n), "켤레 아이디얼의 (n)"은 [[conjugate-ideal|켤레 아이디얼]]의 (n), "켤레와의 곱의 (n)"은 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]의 (n), "주 아이디얼의 노름의 (n)"은 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (n)이다. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 단위원을 갖는 가환환이고 [[integral-domain|정역]]이다.

**1의 증명.** 유한 곱의 (10)을 길이 $2$인 열 $I$, $J$에 쓰고 유한 곱의 (1)을 쓰면 $IJ \ne \{0\}$이다. $m = [\mathcal{O}_d : I]$, $n = [\mathcal{O}_d : J]$, $N = [\mathcal{O}_d : IJ]$로 두자. 켤레와의 곱의 (1)을 $IJ$에 쓰면 $(IJ)\,\sigma_d(IJ) = \iota(N)\mathcal{O}_d$이다. 한편 켤레 아이디얼의 (3)의 (iii)에 의해 $\sigma_d(IJ) = \sigma_d(I)\,\sigma_d(J)$이고, 곱의 (4)의 (i)과 (iii)으로 인수의 순서와 괄호를 바꾸고 켤레와의 곱의 (1)과 곱의 (3)을 쓰면
$$
\begin{aligned}
(IJ)\,\sigma_d(IJ) &= \bigl(I\,\sigma_d(I)\bigr)\bigl(J\,\sigma_d(J)\bigr) \\
&= \bigl(\iota(m)\mathcal{O}_d\bigr)\bigl(\iota(n)\mathcal{O}_d\bigr) \\
&= \iota(mn)\,\mathcal{O}_d
\end{aligned}
$$
이다. 따라서 $\iota(N)\mathcal{O}_d = \iota(mn)\mathcal{O}_d$이고, $N$과 $mn$은 자연수이므로 주 아이디얼의 노름의 (3)에 의해 $N = mn$이다.

**2의 증명.** 첫 등식은 (1)을 $I$, $L$에 쓴 것이다. $I$가 $J$를 나누면 $J = IL$인 아이디얼 $L$이 있고, $J \ne \{0\}$이므로 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)의 (i)에 의해 $L \ne \{0\}$이다. 첫 등식에 의해 $[\mathcal{O}_d : I] \mid [\mathcal{O}_d : J]$이다.

**3의 증명.** $r$에 대한 귀납법(시작점 $0$)을 쓴다. $r = 0$이면 유한 곱의 정의에 의해 왼쪽은 $[\mathcal{O}_d : \mathcal{O}_d] = 1$([[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (3)의 (iii))이고, 오른쪽은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (1)의 빈 곱 $1$이며, $\mathcal{O}_d \ne \{0\}$이다. $r$에서 성립하고 $I_1, \dots, I_{r+1}$이 $\{0\}$이 아닌 아이디얼의 열이라 하자. 유한 곱의 (2)에 의해 $I_1 \cdots I_{r+1} = (I_1 \cdots I_r)\,I_{r+1}$이고, 귀납 가정에 의해 $I_1 \cdots I_r \ne \{0\}$이다. (1)에 의해 $I_1 \cdots I_{r+1} \ne \{0\}$이고
$$
\begin{aligned}
&[\mathcal{O}_d : I_1 \cdots I_{r+1}] \\
&\quad = [\mathcal{O}_d : I_1 \cdots I_r]\,[\mathcal{O}_d : I_{r+1}] \\
&\quad = \bigl([\mathcal{O}_d : I_1] \cdots [\mathcal{O}_d : I_r]\bigr)\,[\mathcal{O}_d : I_{r+1}]
\end{aligned}
$$
이며, 가환환의 유한 곱의 (2)에 의해 이것은 $[\mathcal{O}_d : I_1] \cdots [\mathcal{O}_d : I_{r+1}]$이다. 거듭제곱은 모든 항이 $I$인 길이 $k$인 열의 곱이므로, 같은 열에 이 등식을 쓰고 정수의 거듭제곱이 모든 항이 같은 열의 곱이라는 것(가환환의 유한 곱의 정의)을 쓰면 된다.

**4의 증명.** [[ideal|아이디얼]]의 (6)의 (i)에 의해 $\gamma\mathcal{O}_d$는 아이디얼이고, $\gamma = \gamma \cdot 1 \ne 0$이 그 원소이므로 $\{0\}$이 아니다. 두 원소로 생성되는 아이디얼의 (3)에 의해 $\gamma I = (\gamma\mathcal{O}_d)I$이므로, (1)과 주 아이디얼의 노름의 (1)에 의해 $\gamma I \ne \{0\}$이고 $[\mathcal{O}_d : \gamma I] = |\operatorname{Nm}_d(\gamma)|\,[\mathcal{O}_d : I]$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 노름이 2 와 3 인 두 아이디얼의 곱]
$d = -5$에서 $P$를 아이디얼 $(2, 1 + \sqrt{-5})$, $Q$를 아이디얼 $(3, 1 + \sqrt{-5})$라 합시다. 표준 기저는 $(2, 1, 1)$과 $(3, 1, 1)$이므로 노름은 $2$와 $3$입니다. (1)에 의해 $[\mathcal{O}_{-5} : PQ] = 6$입니다. 실제로 생성원의 곱 $6$, $2 + 2\sqrt{-5}$, $3 + 3\sqrt{-5}$, $(1 + \sqrt{-5})^2 = -4 + 2\sqrt{-5}$는 모두 $1 + \sqrt{-5}$의 배수이고($6 = (1 + \sqrt{-5})(1 - \sqrt{-5})$, $-4 + 2\sqrt{-5} = (1 + \sqrt{-5})^2$), $3 + 3\sqrt{-5} - (2 + 2\sqrt{-5}) = 1 + \sqrt{-5}$가 $PQ$에 들므로 $PQ = (1 + \sqrt{-5})\mathcal{O}_{-5}$입니다. 주 아이디얼의 노름은 $|\operatorname{Nm}_{-5}(1 + \sqrt{-5})| = 6$으로 맞습니다.
:::

:::counterexample[d = −5 에서 P ∩ P 와 P²]
곱셈성은 교집합에서는 성립하지 않습니다. 위의 $P$에 대하여 $P \cap P = P$의 노름은 $2$이지만, $P^2 = P\,\sigma_{-5}(P) = 2\mathcal{O}_{-5}$($\sigma_{-5}(P)$는 아이디얼 $(2, 1 - \sqrt{-5})$이고 $1 - \sqrt{-5} = 2 - (1 + \sqrt{-5})$이므로 $P$와 같습니다)의 노름은 $4 = 2 \cdot 2$입니다.
:::

## 확인 질문

:::check[노름이 소수 $p$인 아이디얼 $I$가 $I = JL$로 쓰이면 $J$와 $L$은 무엇인가?]
$J$, $L$은 $\{0\}$이 아니고(곱이 $I \ne \{0\}$이므로) (1)에 의해 $p = [\mathcal{O}_d : J][\mathcal{O}_d : L]$입니다. $p$의 양의 약수는 $1$과 $p$뿐이므로 한쪽의 노름이 $1$이고, 아이디얼의 노름의 (3)의 (iii)에 의해 그쪽이 $\mathcal{O}_d$, 다른 쪽이 $I$입니다.
:::

:::check[$\gamma = -1$이면 (4)는 무엇을 말하는가?]
$\operatorname{Nm}_d(-1) = 1$이므로 $[\mathcal{O}_d : (-1)I] = [\mathcal{O}_d : I]$입니다. 실제로 $(-1)I = I$입니다. 아이디얼은 $x$를 품으면 $-x$도 품기 때문입니다.
:::
