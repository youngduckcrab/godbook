---
title: 드람 코호몰로지의 퀴네트 공식
title_en: "Künneth Formula for De Rham Cohomology"
aliases: ["곱다양체의 드람 코호몰로지", "미분형식의 퀴네트 공식", "다양체의 푸앵카레 다항식", "de Rham Künneth formula", "cohomology of a product manifold", "Poincaré polynomial"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55N10"]
level: grad
summary: "유한한 볼록한 좋은 덮개를 갖는 두 다양체의 곱의 드람 코호몰로지가 두 인자의 코호몰로지의 텐서곱의 합임을, 볼록한 좋은 덮개의 귀납과 다섯 보조정리로 증명한다. 차원의 공식과 곱의 부호를 얻고 원환면과 구면의 곱을 계산한다."
requires: [abstract-smooth-manifold, differential-form-on-a-manifold, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, convex-good-cover, convex-set, five-lemma, exact-sequence-of-modules, tensor-product-of-vector-spaces, bilinear-map-over-a-field, de-rham-cohomology-of-spheres, cohomology-of-a-finite-quotient]
proof: full
sources:
  - ref: petrov-essence-of-de-rham
    loc: "3절, Theorem 3.4, p.14; 4절, The Künneth Formula, p.17"
    checked: original
    note: "진술은 Theorem 3.4이고 증명은 다른 책을 가리킨다. 정리의 진술에는 덮개의 가정이 없고, p.17의 증명 길잡이에서 유한한 좋은 덮개를 가정한다. 이 항목은 그 가정을 진술에 넣고 증명을 적는다. 예시 '원환면'은 p.14의 예와 같은 대상이다."
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 7절 Good covers and the Mayer-Vietoris argument, p.47"
    checked: original
    note: "좋은 덮개의 귀납으로 증명할 수 있는 정리의 하나로 이름을 든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H^k$와 그 곱 $\wedge$은 [[de-rham-cohomology|드람 코호몰로지]], 볼록한 좋은 덮개는 [[convex-good-cover|그 항목]], 텐서곱은 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]], 쌍선형사상은 [[bilinear-map-over-a-field|그 항목]]의 것이다. $M$과 $N$은 유한한 볼록한 좋은 덮개를 갖는 [[abstract-smooth-manifold|매끄러운 다양체]]이다. 콤팩트한 다양체는 모두 그렇다. $\pi : M \times N \to M$과 $\rho : M \times N \to N$은 사영이다.

**바깥곱.** $a \in H^p(M)$과 $b \in H^q(N)$에 대하여
$$
\begin{aligned}
&a \times b = \pi^*a \wedge \rho^*b \\
&\qquad \in H^{p+q}(M \times N)
\end{aligned}
$$
라 하고 $a$와 $b$의 **바깥곱**이라 한다. $(a, b)$에 대해 쌍선형이다.

다음이 성립한다. $k$는 정수이다.

1. (**퀴네트 공식**) $b_1, \dots, b_s$가 모든 $q$에서 $H^q(N)$의 기저를 모은 것이고 $b_j \in H^{q_j}(N)$이면
   $$
   \begin{aligned}
   &\bigoplus_{j=1}^{s} H^{k-q_j}(M) \to H^k(M \times N), \\
   &(a_1, \dots, a_s) \to \sum_{j=1}^{s} a_j \times b_j
   \end{aligned}
   $$
   는 동형사상이다.
2. (텐서곱으로) $a \otimes b$를 $a \times b$로 보내는 선형사상이 꼭 하나 있고 그것은 동형사상
   $$
   \begin{aligned}
   &\bigoplus_{p+q=k} H^p(M) \otimes H^q(N) \\
   &\qquad \to H^k(M \times N)
   \end{aligned}
   $$
   이다. 합은 $p, q \ge 0$에 대한 것이다. 곧 $(a_i)$가 모든 $H^p(M)$의 기저를 모은 것이면 차수의 합이 $k$인 $a_i \times b_j$들이 $H^k(M \times N)$의 기저이다.
3. (차원) $P_M(x) = \sum_k \dim H^k(M)\,x^k$로 쓰면
   $$
   P_{M \times N}(x) = P_M(x)\,P_N(x)
   $$
   이다. $P_M$을 $M$의 **푸앵카레 다항식**이라 한다. 콕세터 군의 푸앵카레 다항식과 이름만 같다.
4. (곱) $a \in H^p(M)$, $a' \in H^{p'}(M)$, $b \in H^q(N)$, $b' \in H^{q'}(N)$이면
   $$
   \begin{aligned}
   &(a \times b) \wedge (a' \times b') \\
   &\ = (-1)^{qp'}\,(a \wedge a') \times (b \wedge b')
   \end{aligned}
   $$
   이다.
:::

:::english
Let $M$ and $N$ have finite convex good covers, with projections $\pi$, $\rho$ from $M \times N$. For $a \in H^p(M)$ and $b \in H^q(N)$ put $a \times b = \pi^*a \wedge \rho^*b \in H^{p+q}(M \times N)$.

1. (**Künneth formula**) If $b_1, \dots, b_s$ with $b_j \in H^{q_j}(N)$ is a basis of the total cohomology of $N$, then $(a_j) \to \sum_j a_j \times b_j$ is an isomorphism $\bigoplus_j H^{k-q_j}(M) \cong H^k(M \times N)$.
2. Equivalently, $a \otimes b \to a \times b$ gives $\bigoplus_{p+q=k} H^p(M) \otimes H^q(N) \cong H^k(M \times N)$.
3. The Poincaré polynomials satisfy $P_{M \times N} = P_M P_N$.
4. $(a \times b) \wedge (a' \times b') = (-1)^{qp'}(a \wedge a') \times (b \wedge b')$ for $b \in H^q(N)$ and $a' \in H^{p'}(M)$.
:::

## 직관

원과의 곱에서는 $H^k(M \times \mathbb{S}^1)$의 원소가 $M$에서 온 것과, $M$에서 온 것에 원의 각 형식을 곱한 것의 합이었습니다. 퀴네트 공식은 원을 다른 다양체로 바꾸어도 같다고 말합니다. 곱다양체 위의 닫힌 형식은 두 변수가 복잡하게 얽혀 있을 수 있지만, 완전 형식을 빼고 나면 한쪽에서 온 것과 다른 쪽에서 온 것의 곱의 합으로 풀립니다.

증명에서는 $N$을 그대로 두고 $M$만 자릅니다. $M$의 볼록한 조각 $O$에서는 $O \times N$이 $N$으로 줄어들고, 공식은 $H^k(N)$의 원소를 기저로 적은 것에 지나지 않습니다. 조각을 붙일 때에는 $M$ 쪽의 마이어–비토리스 완전열을 차수를 밀어 여러 벌 더한 것과 $M \times N$의 완전열을 견줍니다. $N$의 류는 모든 조각에서 똑같은 배경으로 곱해져 있을 뿐이므로 연결 준동형과도 부호 없이 바뀝니다.

## 증명

:::idea
(1)을 $M$ 대신 $M$의 열린집합 $O$에 대한 명제로 적고 볼록한 좋은 덮개의 귀납 원리를 쓴다.
:::

:::hint
$O \times N$과 $O' \times N$은 $(O \cup O') \times N$의 두 열린집합이다. 사영 $\pi$에 마이어–비토리스 완전열의 자연성을 쓰면 $\delta$와 $\pi^*$가 어떻게 바뀌는가? 그다음 $\rho^*b_j$를 곱하라.
:::

:::proof
**(1).** 볼록한 좋은 덮개의 (5)에 의해 $H^q(N)$은 모두 유한차원이고 $q > \dim N$이면 $\{0\}$이므로 기저를 모은 $b_1, \dots, b_s$가 있다. 열린집합 $O \subseteq M$에 대하여
$$
A^k(O) = \bigoplus_{j=1}^{s} H^{k-q_j}(O)
$$
라 하고 $\kappa_O : A^k(O) \to H^k(O \times N)$을 $\kappa_O(a_1, \dots, a_s) = \sum_j \pi^*a_j \wedge \rho^*b_j$로 정한다. 여기서 $\pi$, $\rho$는 $O \times N$으로 제한한 것이다. "모든 $k$에서 $\kappa_O$가 동형사상이다"를 $\mathcal{P}(O)$라 하고 볼록한 좋은 덮개의 (4)를 쓴다.

(가) $\mathcal{P}(\emptyset)$은 참이다. $x : O \to C$가 $\mathbb{R}^m$의 공집합이 아닌 볼록 열린집합 $C$로 가는 미분동형이라 하자. $H^0(O)$는 $[1]$이 생성하고 다른 차수는 $\{0\}$이므로 $A^k(O)$는 $q_j = k$인 $j$마다의 실수 $c_j$로 이루어지고
$$
\kappa_O\bigl((c_j)\bigr) = \rho^*\Bigl(\sum_{q_j = k} c_jb_j\Bigr)
$$
이다. $q_j = k$인 $b_j$들은 $H^k(N)$의 기저이므로 $\rho^* : H^k(N) \to H^k(O \times N)$이 동형사상임을 보이면 된다. $p_0 \in O$를 정하고 $i(q) = (p_0, q)$라 하자. $\rho \circ i$는 항등사상이다. $t \in \mathbb{R}$, $(p, q) \in O \times N$에 대하여
$$
\begin{aligned}
&F(t, (p, q)) = \\
&\ \bigl(x^{-1}(x(p_0) + t(x(p) - x(p_0))),\ q\bigr)
\end{aligned}
$$
라 하면 $F$는 괄호 안의 점이 $C$에 드는 열린집합에서 정의되고 매끄러우며, $C$가 볼록이므로 그 열린집합은 $[0, 1] \times (O \times N)$을 포함한다. $F(0, \cdot) = i \circ \rho$이고 $F(1, \cdot)$은 항등사상이므로 [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]]의 (3)의 (i)과 (4)의 (i)에 의해 $\rho^*$는 동형사상이다.

(나) $\mathcal{P}(O)$, $\mathcal{P}(O')$, $\mathcal{P}(W)$가 참이고 $W = O \cap O'$이라 하자. $X = O \cup O'$으로 쓴다. 순서쌍 $(O, O')$의 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]을 $j$마다 차수를 $q_j$만큼 밀어 더한 열은 완전하다. 그 다섯 항
$$
\begin{aligned}
&A^{k-1}(O) \oplus A^{k-1}(O') \\
&\ \xrightarrow{s} A^{k-1}(W) \xrightarrow{\delta} A^k(X) \\
&\ \xrightarrow{r} A^k(O) \oplus A^k(O') \\
&\ \xrightarrow{s} A^k(W)
\end{aligned}
$$
와, $X \times N$의 열린집합의 순서쌍 $(O \times N, O' \times N)$의 완전열의 다섯 항을 놓고 세로에 $\kappa$들을 둔다. 사영의 제한과 곱은 열린집합으로의 제한과 바뀌므로 $r$, $s$가 든 네모는 바뀐다. 뒤의 완전열의 연결 준동형을 $\delta'$이라 하자. $(O \times N) \cap (O' \times N) = W \times N$이고 $\pi^{-1}(O) = O \times N$이므로, $a \in H^{k-1-q_j}(W)$에 대하여 그 항목의 (6)과 (4)에서
$$
\begin{aligned}
&\delta'(\pi^*a \wedge \rho^*b_j) \\
&\ = \delta'(\pi^*a) \wedge \rho^*b_j \\
&\ = \pi^*(\delta a) \wedge \rho^*b_j
\end{aligned}
$$
이다. 그러므로 $\delta$가 든 네모도 바뀐다. [[five-lemma|다섯 보조정리]]의 (3)에 의해 $\kappa_X$는 동형사상이다.

따라서 $\mathcal{P}(M)$이 참이다.

**(2).** $H^p(M)$도 유한차원이다. (1)의 왼쪽 공간의 기저는 $j$번째 자리에 $H^{k-q_j}(M)$의 기저의 원소를 둔 것들이므로, 차수의 합이 $k$인 $a_i \times b_j$들은 $H^k(M \times N)$의 기저이다. 텐서곱의 (2)의 (iii)에 의해 $a_i \otimes b_j$들은 왼쪽 직합의 기저이므로 이것을 $a_i \times b_j$로 보내는 선형사상이 하나 있고 동형사상이다. $a \otimes b$와 $a \times b$가 모두 쌍선형이므로 모든 $a$, $b$에서 $a \otimes b$를 $a \times b$로 보낸다.

**(3).** (1)에서 $\dim H^k(M \times N) = \sum_j \dim H^{k-q_j}(M)$이고, 이것은 $\sum_{p+q=k} \dim H^p(M)\dim H^q(N)$, 곧 다항식의 곱의 $x^k$의 계수이다.

**(4).** $\rho^*b \wedge \pi^*a' = (-1)^{qp'}\,\pi^*a' \wedge \rho^*b$이고 당김이 곱을 보존하는 것에서 나온다.
:::

## 예시와 반례

:::example[원환면]
$P_{\mathbb{S}^1}(x) = 1 + x$이므로 $n$차원 원환면의 푸앵카레 다항식은 $(1 + x)^n$입니다. 계수가 이항계수라는 [[de-rham-cohomology-of-spheres|앞의 계산]]과 같습니다.
:::

:::example[두 구면의 곱]
$\mathbb{S}^2 \times \mathbb{S}^2$의 푸앵카레 다항식은 $(1 + x^2)^2 = 1 + 2x^2 + x^4$입니다. 두 인자에서 온 $2$차 류를 $a = [\omega] \times 1$, $b = 1 \times [\omega]$라 하면 $a \wedge a = b \wedge b = 0$이고 $a \wedge b$는 $H^4$의 기저입니다. $2$차 류는 차수가 짝수여서 $a \wedge b = b \wedge a$입니다. 그래서 $(a + b) \wedge (a + b) = 2a \wedge b \ne 0$입니다. $\mathbb{S}^4$는 $H^2$가 $\{0\}$이므로 두 다양체는 미분동형이 아닙니다.
:::

:::counterexample[조각마다 곱이어도 전체가 곱이 아니면]
[[cohomology-of-a-finite-quotient|클라인 병]]의 점 $(u, v)$의 궤도를 $u^2$으로 보내면 원으로 가는 사상이 되고, 짧은 호 위에서는 호와 원의 곱처럼 생겼습니다. 여기서 $u$는 절댓값이 $1$인 복소수로 봅니다. 그러나 푸앵카레 다항식은 $1 + x$이고 $(1 + x)^2$이 아닙니다. 한 바퀴를 돌면 올인 원이 뒤집혀 돌아오므로 올의 류가 전체에서 온 류가 되지 못합니다. 증명에서 $\rho^*b_j$가 전체에서 정의된 류라는 것이 쓰인 까닭입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $N$의 덮개는 어디에 쓰였는가?]
$H^q(N)$이 유한차원이어서 유한 개의 기저를 모을 수 있다는 데에만 쓰였습니다. 귀납은 $M$의 덮개로 했습니다.
:::

:::check[$N$이 $\mathbb{R}^n$이면 (1)은 무엇이 되는가?]
$H^0(\mathbb{R}^n)$만 $1$차원이므로 $s = 1$, $q_1 = 0$이고 $\pi^* : H^k(M) \to H^k(M \times \mathbb{R}^n)$이 동형사상이라는 말입니다. 호모토피 불변성에서 이미 얻은 것입니다.
:::
