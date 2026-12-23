---
title: 다이어그램의 행렬식
title_en: Determinant of a Link Diagram
aliases: [매듭의 행렬식, 연환의 행렬식, 매듭 행렬식, determinant of a knot, determinant of a link, knot determinant]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K14"]
level: undergrad
summary: 색칠 가군에서 수 하나를 뽑아 다이어그램의 행렬식이라 한다. 동치인 다이어그램에서 같고, 색칠의 연립방정식을 적은 행렬에서 행 하나를 지운 소행렬식으로 셈한다. 이 수가 홀수인 것은 매듭 다이어그램일 때뿐이며, 모든 양의 홀수가 어떤 매듭 다이어그램의 행렬식이다.
requires: [euclidean-domain, function, injective-surjective-bijective, even-and-odd, finite-product, greatest-common-divisor, congruence-modulo-n, euclids-lemma, prime-number, group-homomorphism, module-homomorphism, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, elementary-matrix-over-a-ring, equivalent-matrices, minors-of-a-matrix, minor-ideals-are-invariant, smith-normal-form, uniqueness-of-smith-normal-form, cokernel-of-a-matrix, structure-theorem-invariant-factor-form, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams, fox-coloring, quandle, quandle-coloring, tricoloring-examples, coloring-matrix-and-module]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "Definition 7.13과 Remark 7.14, p. 30"
    checked: original
    note: "출처는 거의 고전적인 연환(almost classical link)에서 정한 알렉산더 다항식의 −1에서의 값의 절댓값을 연환의 행렬식이라 하고, 매듭이면 홀수라고 적는다. 이 항목은 알렉산더 다항식을 쓰지 않고 색칠 가군에서 행렬식을 정하며 모든 다이어그램에서 정한다. (5)가 출처의 홀수라는 말과 겹친다. Remark 7.14 는 고전적인 연환에서 이 수가 어떤 아벨군(두 겹 분기 덮개의 1차 호몰로지)의 원소의 개수이고, 행렬식이 0 이라는 것은 그 군이 무한이라는 뜻이라고도 적는다. r ≥ 2 일 때 0 으로 두는 이 항목의 정의와 견줄 만하다."
  - ref: przytycki-3-coloring
    loc: "Definition 3.1, Lemma 3.2와 Theorem 3.3, p. 16"
    checked: original
    note: "이 항목이 쓰는 색칠 가군의 출처이다. 출처의 그 자리에는 색칠 가군에서 정한 행렬식이라는 수가 나오지 않는다. (1)–(7)의 증명은 이 사이트가 썼다."
  - ref: przytycki-trieste-look
    loc: "Proposition 2.2와 그 증명, Fig. 2.3, pp. 21–22"
    checked: original
    note: "Fig. 2.3 은 두 가닥이 k 번 꼬인 자리에서 색이 a, b, 2b − a, 3b − 2a, … 로 등차수열을 이룬다는 것을 보인다. (7)의 증명에서 색이 등차수열이 되는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이 항목에는 "행렬식"이 두 가지 나온다. 정수 정사각행렬 $B$의 행렬식 $\det B$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 여기서 정하는 **다이어그램의 행렬식** $\operatorname{dt}(D)$는 다이어그램 $D$에 정하는 $0$ 이상인 정수이다. 둘을 말로 구별해 적는다.

$D$가 [[link-diagram|연환 다이어그램]]이라 하고, $\operatorname{CM}(D)$와 수 $r$, $d_1, \dots, d_s$는 [[coloring-matrix-and-module|색칠 행렬과 색칠 가군]]의 (5)의 것이라 하자. 곧 $\operatorname{CM}(D) \cong \mathcal{Z}(d_1, \dots, d_s; r)$이고 $r \ge 1$이다. **$D$의 행렬식**(determinant of $D$)을
$$
\operatorname{dt}(D) =
\begin{cases}
d_1 d_2 \cdots d_s & (r = 1) \\
0 & (r \ge 2)
\end{cases}
$$
로 정한다. $r = 1$이고 $s = 0$이면 $\operatorname{dt}(D) = 1$로 둔다.

다음이 성립한다. $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]]이다.

1. (불변량) $D \sim E$이면 $\operatorname{dt}(D) = \operatorname{dt}(E)$이다.
2. (행렬에서 셈하기) $B \in M_{p \times q}(\mathbb{Z})$가 $\operatorname{CM}(D)$의 [[cokernel-of-a-matrix|제시]]라 하자. $\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식 아이디얼]]이다.
   - (i) $p = 1$이면 $B$는 영행렬이고 $\operatorname{dt}(D) = 1$이다.
   - (ii) $p \ge 2$이면 $\mathfrak{d}_{p-1}(B) = \operatorname{dt}(D)\mathbb{Z}$이다. 곧 $\operatorname{dt}(D)$는 $B$의 모든 $p - 1$차 소행렬식을 나누는 $0$ 이상인 정수 가운데, 그런 정수 모두로 나누어떨어지는 것이다($q < p - 1$이면 $\operatorname{dt}(D) = 0$이다).
   - (iii) $p \ge 2$이고 $B$의 모든 열에서 성분의 합이 $0$이라 하자. $1 \le i \le p$이고 $\hat B$가 $B$에서 $i$번째 행을 지운 행렬이면 $\mathfrak{d}_{p-1}(\hat B) = \operatorname{dt}(D)\mathbb{Z}$이다. 특히 $q = p - 1$이면 $\operatorname{dt}(D) = |\det \hat B|$이다.
   - (iv) $p = q \ge 2$이고 $B$의 모든 열과 모든 행에서 성분의 합이 $0$이면, $1 \le i \le p$, $1 \le j \le p$인 모든 $i$, $j$에서 $\operatorname{dt}(D) = |\det B^{(i,j)}|$이다. $B^{(i,j)}$는 $i$번째 행과 $j$번째 열을 지운 소행렬이다.
3. (값) 오른손 세잎매듭, 8자 매듭, 호프 연환, 가상 세잎매듭, 가상 호프 연환의 다이어그램의 행렬식은 차례로 $3$, $5$, $2$, $1$, $2$이다. $\operatorname{dt}(\bigcirc) = 1$이고, 교차점이 없고 원이 둘 이상인 다이어그램의 행렬식은 $0$이다.
4. (행렬식이 0일 때) $\operatorname{dt}(D) = 0$인 것은 정확히 상수 색칠이 아닌 $\operatorname{Di}(\mathbb{Z})$-색칠이 $D$에 있을 때이다. 교차점과 교차점 없는 원이 둘 다 있는 다이어그램의 행렬식은 $0$이다.
5. (홀짝) $\operatorname{dt}(D)$가 홀수인 것은 정확히 $D$가 매듭 다이어그램일 때이다.
6. (거울상과 뒤집기) $\operatorname{dt}(D^-) = \operatorname{dt}(D^{\mathsf r}) = \operatorname{dt}(D)$이다.
7. (모든 홀수) $q$가 양의 홀수라 하자. $C = \{0, 1, \dots, q - 1\}$이라 하고, $0 \le j \le 2q - 1$인 정수 $j$마다 $j$를 $q$로 나눈 나머지를 $c$라 할 때 $j$가 짝수이면 $w_j = c_o$, 홀수이면 $w_j = c_u$로 둔다. 모든 부호를 $1$로 하고 코드가 $w_0 w_1 \cdots w_{2q-1}$인 자료는 매듭 다이어그램이다. 이것을 $T_q$라 하면 $\operatorname{dt}(T_q) = q$이고 $\operatorname{CM}(T_q) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$이다. 따라서 $q$와 $q'$이 서로 다른 양의 홀수이면 $T_q$와 $T_{q'}$은 동치가 아니다.
:::

:::english
Two kinds of "determinant" occur in this entry. The determinant $\det B$ of a square integer matrix $B$ is that of the entry on determinants over a commutative ring. The **determinant of a diagram**, $\operatorname{dt}(D)$, defined here is a nonnegative integer attached to a diagram $D$. We keep the two apart in words.

Let $D$ be a link diagram, and let $\operatorname{CM}(D)$ and the numbers $r$, $d_1, \dots, d_s$ be those of (5) in the entry on the coloring matrix and coloring module. Thus $\operatorname{CM}(D) \cong \mathcal{Z}(d_1, \dots, d_s; r)$ and $r \ge 1$. The **determinant of $D$** is defined by
$$
\operatorname{dt}(D) =
\begin{cases}
d_1 d_2 \cdots d_s & (r = 1) \\
0 & (r \ge 2).
\end{cases}
$$
If $r = 1$ and $s = 0$, we put $\operatorname{dt}(D) = 1$.

The following hold. Here $\sim$ is equivalence of diagrams.

1. (Invariant) If $D \sim E$, then $\operatorname{dt}(D) = \operatorname{dt}(E)$.
2. (Computing from a matrix) Let $B \in M_{p \times q}(\mathbb{Z})$ be a presentation of $\operatorname{CM}(D)$. Here $\mathfrak{d}_k$ denotes the ideal of minors.
   - (i) If $p = 1$, then $B$ is the zero matrix and $\operatorname{dt}(D) = 1$.
   - (ii) If $p \ge 2$, then $\mathfrak{d}_{p-1}(B) = \operatorname{dt}(D)\mathbb{Z}$. That is, among the nonnegative integers dividing all minors of $B$ of order $p - 1$, $\operatorname{dt}(D)$ is the one that is divisible by all of them (if $q < p - 1$, then $\operatorname{dt}(D) = 0$).
   - (iii) Let $p \ge 2$ and suppose that the entries of every column of $B$ add up to $0$. If $1 \le i \le p$ and $\hat B$ is $B$ with the $i$th row deleted, then $\mathfrak{d}_{p-1}(\hat B) = \operatorname{dt}(D)\mathbb{Z}$. In particular, if $q = p - 1$, then $\operatorname{dt}(D) = |\det \hat B|$.
   - (iv) If $p = q \ge 2$ and the entries of every column and of every row of $B$ add up to $0$, then $\operatorname{dt}(D) = |\det B^{(i,j)}|$ for all $i$, $j$ with $1 \le i \le p$ and $1 \le j \le p$. Here $B^{(i,j)}$ is the submatrix obtained by deleting the $i$th row and the $j$th column.
3. (Values) The determinants of the diagrams of the right-handed trefoil, the figure-eight knot, the Hopf link, the virtual trefoil and the virtual Hopf link are $3$, $5$, $2$, $1$ and $2$, respectively. We have $\operatorname{dt}(\bigcirc) = 1$, and a diagram without crossings and with at least two circles has determinant $0$.
4. (When the determinant is 0) $\operatorname{dt}(D) = 0$ exactly when $D$ has a $\operatorname{Di}(\mathbb{Z})$-coloring that is not constant. A diagram that has both crossings and circles without crossings has determinant $0$.
5. (Parity) $\operatorname{dt}(D)$ is odd exactly when $D$ is a knot diagram.
6. (Mirror image and reverse) $\operatorname{dt}(D^-) = \operatorname{dt}(D^{\mathsf r}) = \operatorname{dt}(D)$.
7. (Every odd number) Let $q$ be a positive odd number. Let $C = \{0, 1, \dots, q - 1\}$, and for every integer $j$ with $0 \le j \le 2q - 1$, letting $c$ be the remainder of $j$ on division by $q$, put $w_j = c_o$ if $j$ is even and $w_j = c_u$ if $j$ is odd. The data with all signs $1$ and with code $w_0 w_1 \cdots w_{2q-1}$ form a knot diagram. Calling it $T_q$, we have $\operatorname{dt}(T_q) = q$ and $\operatorname{CM}(T_q) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$. Hence if $q$ and $q'$ are distinct positive odd numbers, then $T_q$ and $T_{q'}$ are not equivalent.
:::

## 직관

세잎매듭에는 $3$이, 8자 매듭에는 $5$가 따라다녔습니다. 색칠의 연립방정식을 풀면 마지막에 $3d = 0$이나 $5d = 0$이 남았기 때문입니다. 이 수를 다이어그램에서 바로 읽는 방법이 있으면 좋겠습니다.

교차점 없는 원이 없으면 변의 수와 조건의 수가 같아서, 연립방정식을 적은 색칠 행렬은 정사각행렬입니다. 그런데 그 행렬식은 $0$입니다. 모든 변을 한 색으로 칠하는 해가 늘 있기 때문입니다. 그 뻔한 해를 없애려면 변 하나의 색을 $0$으로 정하면 됩니다. 행렬에서는 행 하나를 지우는 일입니다. 행을 지우면 열이 하나 남으므로, 남은 행렬에서 만들 수 있는 가장 큰 소행렬식들을 봅니다. 그 최대공약수가 바로 찾던 수입니다. 어느 행을 지워도 같은 수가 나온다는 것이 (2)의 (iii)입니다.

색칠 가군 전체를 적으면 수의 열 $d_1, \dots, d_s$가 필요하지만, 행렬식은 그 곱 하나입니다. 정보를 조금 잃는 대신 셈하기 쉽습니다. $r \ge 2$일 때 $0$으로 정한 것은, 뻔한 해 말고도 정수로 칠하는 해가 더 있어서 행 하나를 지운 뒤의 소행렬식도 모두 $0$이기 때문입니다.

## 증명

:::idea
(2)는 스미스 표준형에서 소행렬식 아이디얼을 읽는 것이다. 열의 합이 0이면 나머지 행을 모두 더해 한 행을 0으로 만들 수 있다. (5)는 2-색칠의 수를 두 가지로 센다. (7)은 색들이 등차수열을 이루게 번호를 다시 매긴다.
:::

:::hint
(7)에서 $q$는 홀수이므로 $h = \frac{q+1}{2}$이 정수이고 $2h$는 법 $q$로 $1$과 합동입니다. 위 통과의 색 $a_i$를 $h$칸씩 건너뛰며 읽어 보세요.
:::

:::proof
**(1)** 색칠 행렬과 색칠 가군의 5에 의해 $r$와 $d_1, \dots, d_s$가 같다.

**(2)** $d'_1, \dots, d'_{\rho}$가 $B$의 [[smith-normal-form|스미스 표준형]]의 영이 아닌 대각성분이고 모두 양수라 하자(스미스 표준형의 존재의 5). 색칠 행렬과 색칠 가군의 6에 의해 $r = p - \rho$이고 $d_1, \dots, d_s$는 $d'_1, \dots, d'_{\rho}$에서 $1$을 뺀 것이다. $r \ge 1$이므로 $\rho \le p - 1$이다.

(i) $p = 1$이면 $\rho = 0$이므로 스미스 표준형의 존재의 6에 의해 $B = O$이고, $r = 1$, $s = 0$이다.

(ii) $\rho = p - 1$이면 $r = 1$이고, [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 1에 의해 $\mathfrak{d}_{p-1}(B) = (d'_1 \cdots d'_{p-1})\mathbb{Z}$이다. $1$을 빼도 곱은 그대로이므로 이 곱은 $\operatorname{dt}(D)$이다. $\rho < p - 1$이면 $r \ge 2$이고 같은 항에 의해 $\mathfrak{d}_{p-1}(B) = \{0\} = \operatorname{dt}(D)\mathbb{Z}$이다. [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 2에 의해, 정수 $a$가 모든 $p - 1$차 소행렬식을 나누는 것은 $\mathfrak{d}_{p-1}(B) \subseteq a\mathbb{Z}$인 것, 곧 $a \mid \operatorname{dt}(D)$인 것과 같다. $q < p - 1$이면 $\mathfrak{d}_{p-1}(B) = \{0\}$으로 정해져 있다.

(iii) $B$의 $i$번째 행에 다른 행을 모두 더한 행렬을 $B'$이라 하자. 열의 합이 $0$이므로 $B'$의 $i$번째 행은 $0$이고 다른 행은 $B$와 같다. $B'$은 $B$에 [[elementary-matrix-over-a-ring|기본 행 연산]]을 거듭한 것이므로 [[equivalent-matrices|동치인 행렬]]의 3과 [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 5에 의해 $\mathfrak{d}_{p-1}(B) = \mathfrak{d}_{p-1}(B')$이다. $q < p - 1$이면 $\mathfrak{d}_{p-1}(\hat B)$도 $\{0\}$이다. $q \ge p - 1$이라 하자. $B'$의 $p - 1$차 소행렬식 가운데 $i$번째 행을 쓰는 것은 영행이 있으므로 $0$이고([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 4), 쓰지 않는 것은 정확히 $\hat B$의 $p - 1$차 소행렬식이다. 소행렬식 아이디얼의 2에 의해 두 아이디얼이 서로를 포함하므로 $\mathfrak{d}_{p-1}(B') = \mathfrak{d}_{p-1}(\hat B)$이다. $q = p - 1$이면 소행렬식과 소행렬식 아이디얼의 5에 의해 $\mathfrak{d}_{p-1}(\hat B) = (\det \hat B)\mathbb{Z}$이고, 한 정수의 배수 전체가 다른 정수의 배수 전체와 같으면 두 정수는 절댓값이 같다.

(iv) $B$에서 $i$번째 행을 지운 $(p - 1) \times p$ 행렬 $\hat B$는 모든 행에서 성분의 합이 $0$이다. 그러므로 $p \times (p - 1)$ 행렬 $\hat B^T$는 모든 열에서 합이 $0$이다. (iii)의 논법은 $\mathfrak{d}_{p-1}(B) = \mathfrak{d}_{p-1}(\hat B)$를 얻을 때 열의 합이 $0$이라는 것만 썼으므로 $\hat B^T$에도 쓸 수 있다. $\hat B^T$에서 $j$번째 행을 지운 행렬은 $(B^{(i,j)})^T$이다. 동치인 행렬의 소행렬식 아이디얼의 3과 함께
$$
\begin{aligned}
&\operatorname{dt}(D)\mathbb{Z} = \mathfrak{d}_{p-1}(\hat B) \\
&\quad = \mathfrak{d}_{p-1}(\hat B^T) = \mathfrak{d}_{p-1}\bigl((B^{(i,j)})^T\bigr) \\
&\quad = \mathfrak{d}_{p-1}(B^{(i,j)}) = (\det B^{(i,j)})\mathbb{Z}
\end{aligned}
$$
를 얻는다.

**(3)** 색칠 행렬과 색칠 가군의 7에 의해 $r = 1$이고 $s = 1$, $d_1 = q$이거나($q = 3, 5, 2, 2$), $r = 1$이고 $s = 0$이다(가상 세잎매듭과 $\bigcirc$). 원이 $k \ge 2$개이고 교차점이 없으면 $r = k \ge 2$이다.

**(4)** 색칠 행렬과 색칠 가군의 1에 의해 $\operatorname{Di}(\mathbb{Z})$-색칠은 준동형 $g : \operatorname{CM}(D) \to \mathbb{Z}$에서 $g \circ u_D$로 하나씩 나온다. 색 $c$의 상수 색칠은 그 항목의 4의 준동형 $s_D$에 대하여 $g = c\,s_D$에서 나온다. $N = \mathcal{Z}(d_1, \dots, d_s; r)$과 동형사상 $\psi : \operatorname{CM}(D) \to N$을 잡자. $\mathbb{Z}/d_i\mathbb{Z}$ 성분만 있는 원소 $z$는 $az = 0$인 정수 $a \ge 1$을 가지므로 $N$에서 $\mathbb{Z}$로의 모든 준동형에서 $0$으로 간다.

$r = 1$이라 하자. 마지막 성분을 값으로 하는 준동형을 $\pi : N \to \mathbb{Z}$라 하면, $N$에서 $\mathbb{Z}$로의 모든 준동형은 $\pi$의 정수배이다. $s_D \circ \psi^{-1} = c\pi$인 $c$가 있고, $s_D$가 전사이므로 $c = 1$이거나 $c = -1$이다. 따라서 모든 준동형 $g$는 $s_D$의 정수배이고 모든 $\operatorname{Di}(\mathbb{Z})$-색칠은 상수 색칠이다.

$r \ge 2$라 하자. 마지막 두 성분을 값으로 하는 준동형을 $\pi_1, \pi_2 : N \to \mathbb{Z}$라 하자. 두 색칠 $\pi_1 \circ \psi \circ u_D$와 $\pi_2 \circ \psi \circ u_D$가 모두 상수 색칠이면 $\pi_1 \circ \psi = c_1 s_D$, $\pi_2 \circ \psi = c_2 s_D$이고 $c_2 \pi_1 = c_1 \pi_2$이다. $\pi_1$의 값이 $1$이고 $\pi_2$의 값이 $0$인 원소에서 $c_2 = 0$을 얻으므로 $\pi_2 = 0$이 되어, $\pi_2$가 전사라는 것과 어긋난다. 따라서 상수 색칠이 아닌 것이 있다.

교차점과 교차점 없는 원이 둘 다 있으면, 교차점 없는 원의 색을 $1$로, 다른 변의 색을 $0$으로 한 함수가 $\operatorname{Di}(\mathbb{Z})$-색칠이고 상수 색칠이 아니다.

**(5)** $D$의 성분의 수를 $\ell$이라 하자. [[fox-coloring|폭스 n-색칠]]의 4에 의해 $|\operatorname{Fox}_2(D)| = 2^{\ell}$이다. $d_1, \dots, d_s$ 가운데 짝수인 것의 개수를 $a$라 하면, 색칠 행렬과 색칠 가군의 8에 의해 $|\operatorname{Fox}_2(D)| = 2^{r + a}$이다. 따라서 $\ell = r + a$이다. $r \ge 1$이므로 $\ell = 1$인 것은 정확히 $r = 1$이고 $a = 0$일 때이다. [[euclids-lemma|유클리드 보조정리]]의 2에 의해 홀수들의 곱은 홀수이므로 이것은 $\operatorname{dt}(D)$가 홀수인 것과 같다($r \ge 2$이면 $\operatorname{dt}(D) = 0$은 짝수이다).

**(6)** 색칠 행렬과 색칠 가군의 9에 의해 색칠 가군이 동형이므로 (5)의 유일성에 의해 $r$와 $d_i$가 같다.

**(7)** 나머지가 $c$인 $j$는 $c$와 $c + q$ 둘이고, $q$가 홀수이므로 둘의 홀짝이 다르다. 따라서 $w_0, \dots, w_{2q-1}$에는 $c_o$와 $c_u$가 꼭 한 번씩 나오고, 이 열은 궤도가 하나인 다이어그램의 코드이다.

$w_j$에서 나가는 변의 색을 $y_j$라 하고, $j$는 법 $2q$로 읽자. 짝수 $j$에서 $w_j$의 (위 가닥)의 조건은 $y_{j-1} = y_j$이다. 정수 $i$에 대하여 $a_i = y_{2i} = y_{2i-1}$로 두면 $a_{i+q} = a_i$이다. $j = 2i + 1$에서 $w_j$는 아래 통과이고 같은 교차점의 위 통과는 $w_{j+q}$이다. $h = \frac{q+1}{2}$로 두면 $j + q = 2(i + h)$이므로 (아래 가닥)의 조건은
$$
a_i + a_{i+1} = 2a_{i+h}
$$
이다. 색칠은 이 조건을 모든 $i$에서 만족하고 $a_{i+q} = a_i$인 $a$로 정해진다.

정수 $l$에 대하여 $b_l = a_{lh}$로 두자. $2h = q + 1$이므로 $b_{2i} = a_i$, $b_{2i+1} = a_{i+h}$, $b_{2i+2} = a_{i+1}$이고, 조건은 모든 정수 $i$에서 $b_{2i} + b_{2i+2} = 2b_{2i+1}$이라는 것이다. $b_{l+q} = b_l$이고 $q$가 홀수이므로 이것은 모든 정수 $l$에서
$$
b_l + b_{l+2} = 2b_{l+1}
$$
이라는 것과 같다. $x = b_0$, $d = b_1 - b_0$으로 두면 이 조건은 모든 $l$에서 $b_{l+1} - b_l = d$, 곧 $b_l = x + ld$라는 것이고, $b_{l+q} = b_l$은 $qd = 0$이라는 것이다. 거꾸로 $qd = 0$인 $x$, $d$에서 $b_l = x + ld$로 두면 $a_i = b_{2i} = x + 2id$는 $a_{i+q} = a_i$와 조건을 만족하고, $a_{lh} = x + 2lhd = x + ld$이다.

따라서 $qd = 0$인 쌍 $(x, d)$에, $0 \le i \le q - 1$에서 $w_{2i}$에서 나가는 변과 그 통과로 들어오는 변의 색이 $x + 2id$인 함수를 대응시키면 $\operatorname{Di}(A)$-색칠 전체와 하나씩 짝지어진다. 색칠 행렬과 색칠 가군의 2에 의해 $\operatorname{CM}(T_q) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$이고, $\operatorname{dt}(T_q) = q$이다. 마지막 문장은 (1)과 [[invariant-of-diagrams|불변량과 판정 방법]]의 2이다.
:::

## 예시와 반례

:::example[세잎매듭의 행렬식을 소행렬로 셈하기]
오른손 세잎매듭의 색칠 가군의 제시
$$
B = \begin{pmatrix} -2 & 1 & 1 \\ 1 & 1 & -2 \\ 1 & -2 & 1 \end{pmatrix}
$$
는 색칠 행렬과 색칠 가군의 예시에서 얻은 것입니다. 모든 행과 모든 열에서 성분의 합이 $0$이므로 (2)의 (iv)를 쓸 수 있습니다. 첫째 행과 첫째 열을 지우면
$$
\det \begin{pmatrix} 1 & -2 \\ -2 & 1 \end{pmatrix} = 1 - 4 = -3
$$
이고 $\operatorname{dt}(D) = 3$입니다. 셋째 행과 첫째 열을 지워도 $1 \cdot (-2) - 1 \cdot 1 = -3$으로 절댓값이 같습니다.
:::

:::example[8자 매듭의 행렬식을 소행렬로 셈하기]
8자 매듭의 색칠에서 토막의 색 $x$, $y$, $z$, $w$의 조건은 $x + y = 2z$, $y + z = 2w$, $z + w = 2x$, $w + x = 2y$입니다. 이것을 열로 적으면
$$
B = \begin{pmatrix} 1 & 0 & -2 & 1 \\ 1 & 1 & 0 & -2 \\ -2 & 1 & 1 & 0 \\ 0 & -2 & 1 & 1 \end{pmatrix}
$$
입니다. 세잎매듭에서와 같은 까닭으로 $B$는 색칠 가군의 제시이고, 모든 행과 열에서 합이 $0$입니다. 넷째 행과 넷째 열을 지운 행렬의 행렬식은 다음과 같습니다.
$$
\det \begin{pmatrix} 1 & 0 & -2 \\ 1 & 1 & 0 \\ -2 & 1 & 1 \end{pmatrix} = 1 - 6 = -5
$$
첫째 열로 전개하면 $1 \cdot (1 - 0)$, $-1 \cdot (0 + 2)$, $-2 \cdot (0 + 2)$의 합입니다. 따라서 $\operatorname{dt}(D) = 5$입니다.
:::

:::example[q가 1, 3, 5일 때의 코드]
(7)의 자료를 교차점의 이름 $0, 1, \dots$ 그대로 적으면 다음과 같습니다.

- $T_1$: O0+ U0+
- $T_3$: O0+ U1+ O2+ U0+ O1+ U2+
- $T_5$: O0+ U1+ O2+ U3+ O4+ U0+ O1+ U2+ O3+ U4+

$T_1$은 교차점이 하나인 매듭 다이어그램이고 $\bigcirc$와 동치입니다. $T_3$은 이름 $0$, $1$, $2$를 $1$, $2$, $3$으로 바꾸면 오른손 세잎매듭의 코드와 같습니다. $T_5$의 행렬식은 $5$이므로 $T_3$과도 $\bigcirc$와도 동치가 아닙니다.
:::

:::counterexample[행렬식으로 가르지 못하는 두 다이어그램]
가상 세잎매듭의 다이어그램의 행렬식은 $1$이고 $\bigcirc$의 행렬식도 $1$입니다. 이 항목의 수로는 둘을 가르지 못합니다. (1)이 말하는 것은 동치이면 행렬식이 같다는 한 방향뿐이고, 행렬식이 같을 때는 아무 말도 하지 않습니다. $T_5$와 8자 매듭도 행렬식이 $5$로 같고 색칠 가군도 동형입니다.
:::

:::counterexample[행과 열을 아무렇게나 지울 수 없는 경우]
(2)의 (iv)에는 행의 합이 $0$이라는 조건이 있습니다. 가상 호프 연환의 색칠 행렬
$$
A_D = \begin{pmatrix} 0 & -2 \\ 0 & 2 \end{pmatrix}
$$
은 열의 합은 $0$이지만 행의 합은 $0$이 아닙니다. 행 하나와 첫째 열을 지우면 남는 수는 $2$나 $-2$이고, 행 하나와 둘째 열을 지우면 $0$입니다. 행렬식 $2$는 열을 모두 남기고 (iii)으로 읽어야 합니다. 행 하나를 지운 $1 \times 2$ 행렬의 1차 소행렬식은 $0$과 $2$이고, 이들이 생성하는 아이디얼은 $2\mathbb{Z}$입니다.
:::

## 확인 질문

:::check[성분이 둘인 다이어그램]
성분이 둘인 다이어그램의 행렬식이 $3$일 수 있나요?

**답.** 없습니다. (5)에 의해 행렬식이 홀수이면 매듭 다이어그램입니다. 성분이 둘이면 행렬식은 짝수이고, $0$일 수도 있습니다.
:::

:::check[떨어진 두 세잎매듭]
세잎매듭의 코드를 이름만 다르게 하여 두 벌 나란히 적은 다이어그램 $D$를 생각합시다. 성분이 둘이고 두 성분은 어느 교차점에서도 만나지 않습니다. $\operatorname{dt}(D)$는 얼마인가요?

**답.** $0$입니다. 한 성분의 변을 모두 $0$으로, 다른 성분의 변을 모두 $1$로 칠하면 모든 교차점에서 조건이 성립합니다. 각 교차점의 네 변이 한 성분에 들어 있기 때문입니다. 이것은 상수 색칠이 아닌 $\operatorname{Di}(\mathbb{Z})$-색칠이므로 (4)에 의해 행렬식은 $0$입니다.
:::

:::check[짝수 q에서는]
(7)의 규칙을 $q = 2$로 쓰면 매듭 다이어그램이 나오나요?

**답.** 아닙니다. $w_0 = 0_o$, $w_1 = 1_u$, $w_2 = 0_o$, $w_3 = 1_u$가 되어 같은 통과가 두 번 나오고 $0_u$와 $1_o$는 나오지 않습니다. $j$와 $j + q$의 홀짝이 다르려면 $q$가 홀수여야 합니다.
:::
