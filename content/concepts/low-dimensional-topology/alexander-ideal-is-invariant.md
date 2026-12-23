---
title: 알렉산더 아이디얼은 불변량이다
title_en: The Alexander Ideals Are Invariants
aliases: [알렉산더 아이디얼, 초등 아이디얼의 불변, 동형인 가군의 소행렬식 아이디얼, Alexander ideal, elementary ideals of a link diagram, Fitting ideal]
kind: theorem
field: low-dimensional-topology
msc: ["57K14", "57K10", "13"]
level: undergrad
summary: 동형인 두 가군을 제시하는 행렬은 크기가 달라도 생성원의 개수에서 센 소행렬식 아이디얼이 같다는 것을 정역 위에서 증명한다. 동치인 다이어그램의 알렉산더 가군은 동형이므로 알렉산더 행렬의 소행렬식 아이디얼은 다이어그램의 불변량이다. 평면이라는 가정은 필요하지 않다.
requires: [link-diagram, link-diagram-examples, equivalence-of-link-diagrams, invariant-of-diagrams, mirror-reverse-crossing-change, quandle, quandle-coloring, colorings-are-invariant, alexander-matrix, laurent-polynomial-ring, integral-domain, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, minors-of-a-matrix, minor-ideals-over-a-domain, module, module-homomorphism, cokernel-of-a-matrix, finite-sums-in-a-ring]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "4절, p. 13 (식 (6)과 그 아래 문단)"
    checked: original
    note: "출처는 군의 표시에서 얻은 행렬의 (n − k) × (n − k) 소행렬식 전체가 생성하는 아이디얼을 k-th elementary ideal E_k 라 하고, 행렬은 표시를 고르는 데 달려 있지만 E_k 의 열은 그렇지 않다고 증명 없이 적는다. 매듭군이 불변량이므로 이 아이디얼도 불변량이라는 것이 출처의 길이다. 이 항목은 군 대신 색칠의 맞대응으로 가군의 동형을 얻는다. 출처의 행렬은 군의 생성원과 관계를 행과 열에 두는 방법이 이 항목과 다를 수 있고, 두 아이디얼이 같다는 것은 이 항목이 주장하지 않는다. 출처는 0번째 아이디얼이 언제나 {0} 이라고 적는다. (3)의 (ii)가 이 항목의 아이디얼에서 그에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$와 변의 집합 $E_D$는 [[link-diagram|연환 다이어그램]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 불변량은 [[invariant-of-diagrams|불변량과 판정 방법]]의 것이다. 알렉산더 행렬 $\mathsf{M}_D$와 알렉산더 가군 $\operatorname{AM}(D)$는 [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]], 여핵과 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]], 모든 정수 $l$에 대한 $\mathfrak{d}_l$은 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 것이다.

**알렉산더 아이디얼.** 정수 $j$에 대하여
$$
\mathfrak{f}_j(D) = \mathfrak{d}_{|E_D| - j}(\mathsf{M}_D)
$$
로 둔다. $\mathbb{Z}[t^{\pm 1}]$의 아이디얼이다. $\mathfrak{f}_1(D)$를 $D$의 **알렉산더 아이디얼**(Alexander ideal)이라 한다.

다음이 성립한다. (1)은 다이어그램과 상관없는 행렬의 사실이다.

1. (행렬의 두 사실)
   - (i) (동형인 가군) $R$가 [[integral-domain|정역]]이고 $A \in M_{p \times q}(R)$, $B \in M_{p' \times q'}(R)$이며 $\operatorname{Coker} A \cong \operatorname{Coker} B$라 하자. 그러면 모든 정수 $j$에서 $\mathfrak{d}_{p-j}(A) = \mathfrak{d}_{p'-j}(B)$이다.
   - (ii) (전사 환 준동형) $R$, $S$가 단위원을 갖는 가환환이고 $\theta : R \to S$가 $\theta(1) = 1$인 전사 [[ring-homomorphism|환 준동형]]이라 하자. $A \in M_{p \times q}(R)$의 성분을 $\theta$로 옮긴 행렬을 $\theta(A)$라 하면, 모든 정수 $l$에서 $\mathfrak{d}_l(\theta(A)) = \{\theta(f) : f \in \mathfrak{d}_l(A)\}$이다.
2. (불변) $D \sim E$이면 $\operatorname{AM}(D) \cong \operatorname{AM}(E)$이고, 모든 정수 $j$에서 $\mathfrak{f}_j(D) = \mathfrak{f}_j(E)$이다. 두 아이디얼은 $\mathbb{Z}[t^{\pm 1}]$의 부분집합으로 같다. 특히 $\mathfrak{f}_j(D)$는 번호를 붙이는 방법에 상관없다.
3. (포함과 끝)
   - (i) 모든 정수 $j$에서 $\mathfrak{f}_j(D) \subseteq \mathfrak{f}_{j+1}(D)$이다.
   - (ii) $j \le 0$이면 $\mathfrak{f}_j(D) = \{0\}$이고, $j \ge |E_D|$이면 $\mathfrak{f}_j(D) = \mathbb{Z}[t^{\pm 1}]$이다.
4. (교차점 없는 원) $\mathfrak{f}_1(\bigcirc) = \mathbb{Z}[t^{\pm 1}]$이다. $C = \emptyset$이고 $k \ge 2$이거나, $C \ne \emptyset$이고 $k \ge 1$이면 $\mathfrak{f}_1(D) = \{0\}$이다.
5. (다른 제시에서 읽기) $B \in M_{p \times q}(\mathbb{Z}[t^{\pm 1}])$가 $\operatorname{AM}(D)$의 제시이면 모든 정수 $j$에서 $\mathfrak{f}_j(D) = \mathfrak{d}_{p-j}(B)$이다. 특히 $f \in \mathbb{Z}[t^{\pm 1}]$이고 $\begin{pmatrix} f \\ 0 \end{pmatrix}$이 $\operatorname{AM}(D)$의 제시이면 $\mathfrak{f}_1(D) = f\,\mathbb{Z}[t^{\pm 1}]$이다.
6. (거울상과 뒤집기) $D^-$와 $D^{\mathsf r}$이 [[mirror-reverse-crossing-change|거울상과 뒤집은 다이어그램]]이면 모든 정수 $j$에서
   $$
   \begin{aligned}
   &\mathfrak{f}_j(D^-) = \mathfrak{f}_j(D^{\mathsf r}) \\
   &\quad = \{f(t^{-1}) : f \in \mathfrak{f}_j(D)\}
   \end{aligned}
   $$
   이다.
:::

:::english
Diagrams $D = (C, \varepsilon, \nu, k)$, the set of edges $E_D$, equivalence $\sim$ and invariants are as in their entries. The Alexander matrix $\mathsf{M}_D$ and the Alexander module $\operatorname{AM}(D)$ are as in the entry on the Alexander matrix, cokernels and presentations as in the entry on cokernels of matrices, and $\mathfrak{d}_l$, for every integer $l$, as in the entry on ideals of minors over an integral domain.

**Alexander ideals.** For an integer $j$ put
$$
\mathfrak{f}_j(D) = \mathfrak{d}_{|E_D| - j}(\mathsf{M}_D).
$$
It is an ideal of $\mathbb{Z}[t^{\pm 1}]$. We call $\mathfrak{f}_1(D)$ the **Alexander ideal** of $D$.

The following hold. Item 1 is a fact about matrices, not about diagrams.

1. (Two facts about matrices)
   - (i) (Isomorphic modules) Let $R$ be an integral domain, $A \in M_{p \times q}(R)$ and $B \in M_{p' \times q'}(R)$ with $\operatorname{Coker} A \cong \operatorname{Coker} B$. Then $\mathfrak{d}_{p-j}(A) = \mathfrak{d}_{p'-j}(B)$ for every integer $j$.
   - (ii) (Surjective ring homomorphisms) Let $R$, $S$ be commutative rings with identity and $\theta : R \to S$ a surjective ring homomorphism with $\theta(1) = 1$. If $\theta(A)$ is the matrix obtained by applying $\theta$ to the entries of $A \in M_{p \times q}(R)$, then $\mathfrak{d}_l(\theta(A)) = \{\theta(f) : f \in \mathfrak{d}_l(A)\}$ for every integer $l$.
2. (Invariance) If $D \sim E$, then $\operatorname{AM}(D) \cong \operatorname{AM}(E)$, and $\mathfrak{f}_j(D) = \mathfrak{f}_j(E)$ for every integer $j$. The two ideals are equal as subsets of $\mathbb{Z}[t^{\pm 1}]$. In particular $\mathfrak{f}_j(D)$ does not depend on the numbering.
3. (Inclusions and ends)
   - (i) $\mathfrak{f}_j(D) \subseteq \mathfrak{f}_{j+1}(D)$ for every integer $j$.
   - (ii) If $j \le 0$ then $\mathfrak{f}_j(D) = \{0\}$, and if $j \ge |E_D|$ then $\mathfrak{f}_j(D) = \mathbb{Z}[t^{\pm 1}]$.
4. (Circles without crossings) $\mathfrak{f}_1(\bigcirc) = \mathbb{Z}[t^{\pm 1}]$. If $C = \emptyset$ and $k \ge 2$, or if $C \ne \emptyset$ and $k \ge 1$, then $\mathfrak{f}_1(D) = \{0\}$.
5. (Reading from another presentation) If $B \in M_{p \times q}(\mathbb{Z}[t^{\pm 1}])$ is a presentation of $\operatorname{AM}(D)$, then $\mathfrak{f}_j(D) = \mathfrak{d}_{p-j}(B)$ for every integer $j$. In particular, if $f \in \mathbb{Z}[t^{\pm 1}]$ and $\begin{pmatrix} f \\ 0 \end{pmatrix}$ is a presentation of $\operatorname{AM}(D)$, then $\mathfrak{f}_1(D) = f\,\mathbb{Z}[t^{\pm 1}]$.
6. (Mirror image and reverse) If $D^-$ and $D^{\mathsf r}$ are the mirror image and the reverse, then for every integer $j$
   $$
   \begin{aligned}
   &\mathfrak{f}_j(D^-) = \mathfrak{f}_j(D^{\mathsf r}) \\
   &\quad = \{f(t^{-1}) : f \in \mathfrak{f}_j(D)\}.
   \end{aligned}
   $$
:::

## 직관

정수 행렬로 만든 색칠 가군은 구조 정리로 꼴을 적을 수 있었습니다. 로랑 다항식환 위에는 그런 구조 정리가 없으므로 가군 전체를 적어 견주기는 어렵습니다. 대신 가군에서 계산할 수 있는 것을 하나 뽑습니다. 제시하는 행렬의 소행렬식이 생성하는 아이디얼입니다.

걱정은 하나입니다. 같은 가군도 여러 행렬로 제시할 수 있고 행렬의 크기도 제각각입니다. 생성원을 하나 더 쓰면 행이 늘고, 그 생성원이 군더더기라는 관계가 열로 하나 붙습니다. 새 관계의 새 생성원 자리에는 $-1$이 있으므로 그 행과 열을 지우면 처음 행렬이 됩니다. 이때 소행렬식의 차수도 하나 줄어듭니다. 그래서 차수를 생성원의 개수에서 거꾸로 세면 같은 아이디얼이 됩니다.

두 제시를 견주는 방법은 생성원을 모두 합치는 것입니다. 첫째 제시의 생성원과 둘째 제시의 생성원을 다 쓰면 관계 전체도 하나로 정해집니다. 이 큰 제시에서 둘째 쪽 생성원을 군더더기로 보고 지우면 첫째 행렬이, 첫째 쪽을 지우면 둘째 행렬이 나옵니다.

다이어그램 쪽에서는 새로 할 일이 거의 없습니다. 움직임마다 행렬이 어떻게 바뀌는지 따라가지 않아도, 색칠의 맞대응이 준동형과 맞는다는 것에서 가군의 동형이 나오기 때문입니다.

## 증명

:::idea
(1)의 (i)은 두 가군의 생성원을 합친 큰 행렬 둘을 만들어 열이 서로의 결합임을 보고, 성분이 $-1$인 자리를 써서 행과 열을 하나씩 지운다. (2)의 동형은 보편 성질과 색칠의 맞대응에서 나온다.
:::

:::hint
(1)의 (i)에서 $x_1, \dots, x_p$와 $y_1, \dots, y_{p'}$이 같은 가군을 생성한다고 합시다. $y_1$은 $x_i$들로 적을 수 있습니다. 그 식을 관계로 읽으면 $y_1$의 계수는 무엇인가요?
:::

:::hint
(4)에서 교차점 없는 원의 행은 $0$입니다. 그 행을 지우고 남은 행을 모두 더하면 무엇이 되나요?
:::

:::proof
"소행렬식의 ($n$)"은 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]], "정역의 ($n$)"은 정역 위의 소행렬식 아이디얼의 번호이다.

**(1)** (i) $M = \operatorname{Coker} B$라 하고 동형사상 $\psi : \operatorname{Coker} A \to M$을 잡자. $A$의 열이 생성하는 부분가군을 $K_A$, $B$의 열이 생성하는 부분가군을 $K_B$라 하고, $1 \le i \le p$에서 $x_i = \psi(e_i + K_A)$, $1 \le i \le p'$에서 $y_i = e_i + K_B$로 두자. 행렬의 여핵과 제시의 1에 의해 $x_1, \dots, x_p$는 $M$을 생성하고, $\sum_{i=1}^{p} r_i x_i = 0$인 것은 정확히 $r \in K_A$일 때이다. $y$들과 $K_B$에 대해서도 같다. 그러므로
$$
\begin{aligned}
y_l &= \sum_{i=1}^{p} w_{i,l}\, x_i \quad (1 \le l \le p'), \\
x_i &= \sum_{l=1}^{p'} z_{l,i}\, y_l \quad (1 \le i \le p)
\end{aligned}
$$
인 $w_{i,l}, z_{l,i} \in R$가 있다. $R^{p+p'}$의 원소를 $r \in R^p$와 $s \in R^{p'}$을 이어 $(r, s)$로 쓰고
$$
\begin{aligned}
K = \Bigl\{(r, s) :{} &\sum_{i=1}^{p} r_i x_i \\
&+ \sum_{l=1}^{p'} s_l y_l = 0\Bigr\}
\end{aligned}
$$
이라 하자. $w_l = (w_{1,l}, \dots, w_{p,l})$, $z_i = (z_{1,i}, \dots, z_{p',i})$로 쓰고 행이 $p + p'$개인 두 행렬을 만든다.

- $A^{+}$의 열은 $A$의 열 $a$마다 $(a, 0)$을 차례로 놓고 그 뒤에 $(w_1, -e_1), \dots, (w_{p'}, -e_{p'})$을 놓은 것이다. 열은 $q + p'$개이다.
- $B^{+}$의 열은 $B$의 열 $b$마다 $(0, b)$를 차례로 놓고 그 뒤에 $(-e_1, z_1), \dots, (-e_p, z_p)$를 놓은 것이다. 열은 $q' + p$개이다.

두 행렬의 열은 모두 $K$에 든다. 거꾸로 $(r, s) \in K$이면 $(r, s) + \sum_{l=1}^{p'} s_l (w_l, -e_l)$은 $K$에 들고 $(r', 0)$ 꼴이다. 이때 $\sum r'_i x_i = 0$이므로 $r' \in K_A$이고 $(r', 0)$은 $A^{+}$의 처음 $q$개의 열의 결합이다. 따라서 $K$의 모든 원소는 $A^{+}$의 열의 결합이다. 두 쪽의 구실을 바꾸면 $B^{+}$의 열의 결합이기도 하다. 그러므로 $A^{+}$와 $B^{+}$의 열은 서로의 열의 결합이고, 정역의 (3)에 의해 모든 정수 $l$에서 $\mathfrak{d}_l(A^{+}) = \mathfrak{d}_l(B^{+})$이다.

$A^{+}$의 마지막 행에서 $0$이 아닌 성분은 마지막 열의 $-1$뿐이다. 정역의 (5)에 의해 마지막 행과 마지막 열을 지우면 차수가 하나 준 아이디얼이 된다. 남은 행렬도 $p'$을 하나 줄인 같은 꼴이므로 이것을 $p'$번 하면 $A$가 남고, 모든 정수 $l$에서 $\mathfrak{d}_{l+p'}(A^{+}) = \mathfrak{d}_l(A)$이다. $B^{+}$에서는 $1 \le i \le p$인 $i$번째 행에서 $0$이 아닌 성분이 $q' + i$번째 열의 $-1$뿐이므로 같은 방법으로 처음 $p$개의 행과 마지막 $p$개의 열을 지워 $\mathfrak{d}_{l+p}(B^{+}) = \mathfrak{d}_l(B)$를 얻는다. 따라서
$$
\begin{aligned}
\mathfrak{d}_{p-j}(A) &= \mathfrak{d}_{p+p'-j}(A^{+}) \\
&= \mathfrak{d}_{p+p'-j}(B^{+}) = \mathfrak{d}_{p'-j}(B)
\end{aligned}
$$
이다.

(ii) $l \le 0$이면 두 쪽이 모두 $S$이다. $l > p$이거나 $l > q$이면 두 쪽이 모두 $\{0\}$이다. $1 \le l \le p$, $l \le q$라 하자. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\theta(A)$의 $l$차 소행렬식은 정확히 $A$의 $l$차 소행렬식의 $\theta$의 값이다. $\theta$가 전사이므로 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)에 의해 $J = \{\theta(f) : f \in \mathfrak{d}_l(A)\}$는 $S$의 아이디얼이고, $\theta(A)$의 $l$차 소행렬식을 모두 원소로 갖는다. 소행렬식의 (2)에 의해 $\mathfrak{d}_l(\theta(A)) \subseteq J$이다. 거꾸로 $\mathfrak{d}_l(A)$의 원소는 $c_i$가 $A$의 $l$차 소행렬식인 $\sum c_i r_i$ 꼴이므로, 그 $\theta$의 값 $\sum \theta(c_i)\theta(r_i)$는 $\mathfrak{d}_l(\theta(A))$에 든다.

**(2)** [[colorings-are-invariant|색칠의 수는 불변량이다]]의 1에 의해 $D$에서 $E$로의 색칠의 맞대응 $\Phi$가 있다. $M = \operatorname{AM}(D)$, $N = \operatorname{AM}(E)$로 줄여 쓰고, $\Phi_{\operatorname{Alex}_t(M)}$, $\Phi_{\operatorname{Alex}_t(N)}$을 $\Phi_M$, $\Phi_N$으로 쓰자. $E$에 알렉산더 행렬과 알렉산더 가군의 1을 쓰면 $\alpha \circ v_E = \Phi_M(v_D)$인 준동형 $\alpha : N \to M$이 있고, $D$에 쓰면 $\beta \circ v_D = \Phi_N^{-1}(v_E)$인 준동형 $\beta : M \to N$이 있다. 준동형은 [[quandle|퀀들]]의 7의 (iv)에 의해 알렉산더 퀀들 사이의 퀀들 준동형이므로 맞대응의 등식을 쓸 수 있다.
$$
\begin{aligned}
&\Phi_M(\alpha \circ \beta \circ v_D) \\
&\quad = \alpha \circ \Phi_N(\beta \circ v_D) \\
&\quad = \alpha \circ v_E = \Phi_M(v_D)
\end{aligned}
$$
$\Phi_M$은 단사이므로 $\alpha \circ \beta \circ v_D = v_D$이고, 보편 성질의 유일성에 의해 $\alpha \circ \beta$는 항등함수이다. 또
$$
\begin{aligned}
&\beta \circ \alpha \circ v_E = \beta \circ \Phi_M(v_D) \\
&\quad = \Phi_N(\beta \circ v_D) = v_E
\end{aligned}
$$
이므로 $\beta \circ \alpha$도 항등함수이다. 따라서 $\alpha$는 동형사상이다. 두 가군은 $\mathsf{M}_D$와 $\mathsf{M}_E$의 여핵이고 행의 개수는 $|E_D|$와 $|E_E|$이다. $\mathbb{Z}[t^{\pm 1}]$은 정역이므로([[laurent-polynomial-ring|로랑 다항식환]]의 8의 (i)) (1)의 (i)에 의해 아이디얼이 같다. 번호를 다르게 붙인 두 행렬에는 알렉산더 행렬과 알렉산더 가군의 2와 (1)의 (i)을 쓴다.

**(3)** (i)은 정역 위의 소행렬식 아이디얼의 정의에 붙은 포함 관계이다. (ii) $j \ge |E_D|$이면 차수가 $0$ 이하이다. $m = |E_D|$라 하자. 알렉산더 행렬과 알렉산더 가군의 3에 의해 첫째 행에 다른 행을 모두 더하면 영행이 되고, 정역의 (4)의 (iii)에 의해 아이디얼은 그대로이다. 이 행렬의 $m$차 소행렬식은 모든 행을 쓰므로 영행이 있어 $0$이다([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)). 따라서 $\mathfrak{f}_0(D) = \{0\}$이고 (i)에 의해 $j \le 0$이면 $\mathfrak{f}_j(D) = \{0\}$이다.

**(4)** $\bigcirc$에서는 $|E_{\bigcirc}| = 1$이므로 $\mathfrak{f}_1(\bigcirc) = \mathfrak{d}_0(\mathsf{M}_{\bigcirc}) = \mathbb{Z}[t^{\pm 1}]$이다. 나머지 경우에는 $m = |E_D| \ge 2$이다. $C = \emptyset$이고 $k \ge 2$이면 $\mathsf{M}_D$는 영행렬이므로 $m - 1$차 소행렬식은 있더라도 $0$이다. $C \ne \emptyset$이고 $k \ge 1$이라 하자. 교차점 없는 원의 변은 어느 열에도 나오지 않으므로 그 행은 $0$이다. $\mathsf{M}_D$의 $m - 1$차 소행렬식은 행을 하나만 뺀 것이다. 뺀 행이 이 영행이 아니면 영행이 남아 있어 $0$이다. 뺀 행이 이 영행이면 남은 행을 모두 더한 것이 $0$이므로, 행렬식 함수의 (2)의 (ii)에 의해 한 행을 영행으로 바꾸어도 행렬식이 같고 그 값은 $0$이다. 소행렬식의 (2)에 의해 $\mathfrak{f}_1(D) = \{0\}$이다.

**(5)** $\operatorname{Coker} B \cong \operatorname{AM}(D) = \operatorname{Coker} \mathsf{M}_D$이므로 (1)의 (i)이다. 특히 이하에서는 $p = 2$이고, 소행렬식의 (4)에 의해 $\mathfrak{d}_1$은 성분 $f$, $0$을 원소로 갖는 가장 작은 아이디얼 $f\,\mathbb{Z}[t^{\pm 1}]$이다.

**(6)** $D'$이 $D^-$이거나 $D^{\mathsf r}$이라 하고 $\sigma(f) = f(t^{-1})$이라 하자. $|E_{D'}| = |E_D|$이다. 알렉산더 행렬과 알렉산더 가군의 5와 정역의 (3)에 의해 모든 정수 $l$에서 $\mathfrak{d}_l(\mathsf{M}_{D'}) = \mathfrak{d}_l(\sigma(\mathsf{M}_D))$이다. $\sigma$는 $1$을 $1$로 보내는 환 동형사상이므로 (1)의 (ii)에 의해 이것은 $\{\sigma(f) : f \in \mathfrak{d}_l(\mathsf{M}_D)\}$이다.
:::

## 예시와 반례

:::example[크기가 다른 두 제시]
$f \in \mathbb{Z}[t^{\pm 1}]$이라 하고 $A = \begin{pmatrix} f \end{pmatrix}$, $B = \begin{pmatrix} f & 1 \\ 0 & -1 \end{pmatrix}$이라 합시다. $B$는 생성원 $y$를 하나 더 두고 $x - y = 0$이라는 관계를 붙인 것이므로 두 여핵은 동형입니다. (1)의 (i)에서 $j = 0$이면 $\mathfrak{d}_1(A) = f\,\mathbb{Z}[t^{\pm 1}]$과 $\mathfrak{d}_2(B) = (-f)\mathbb{Z}[t^{\pm 1}]$이 같고, $j = 1$이면 $\mathfrak{d}_0(A)$와 $\mathfrak{d}_1(B)$가 둘 다 환 전체입니다. 차수를 맞추지 않고 $\mathfrak{d}_1$끼리 견주면 $f$가 가역원이 아닐 때 서로 다릅니다.
:::

:::example[가상 호프 연환과 호프 연환의 알렉산더 아이디얼]
가상 호프 연환 (O1+)(U1+)의 알렉산더 행렬의 열은 $0$과 $(1 - t)(\mathbf{e}_{1_o} - \mathbf{e}_{1_u})$입니다. $|E_D| = 2$이므로 $\mathfrak{f}_1$은 1차 소행렬식, 곧 성분이 생성하는 아이디얼이고 $(t - 1)\mathbb{Z}[t^{\pm 1}]$입니다.

호프 연환에서는 $|E_D| = 4$입니다. 두 성분의 색을 $1_o$에서 나가는 변의 $x$와 $2_o$에서 나가는 변의 $x + d$로 두면, 각 성분은 다른 성분 아래를 한 번 지나 제자리로 돌아오므로 조건은 $x = tx + (1 - t)(x + d)$와 $x + d = t(x + d) + (1 - t)x$입니다. 둘 다 $(1 - t)d = 0$이고, (5)에 의해 $\mathfrak{f}_1$은 역시 $(t - 1)\mathbb{Z}[t^{\pm 1}]$입니다. 두 연환은 연결수로 가를 수 있지만 이 아이디얼로는 가르지 못합니다.
:::

:::counterexample[평면이 아닌 매듭의 알렉산더 아이디얼이 환 전체인 경우]
가상 세잎매듭 O1+ O2+ U1+ U2+의 알렉산더 가군은 $\bigcirc$의 것과 동형입니다. 모든 색칠이 상수 색칠이기 때문입니다. 그래서 $\mathfrak{f}_1$은 환 전체이고, 이 아이디얼은 가상 세잎매듭이 $\bigcirc$와 동치인지에 대해 아무것도 말해 주지 않습니다. (2)는 동치이면 아이디얼이 같다는 한 방향의 진술입니다.
:::

## 확인 질문

:::check[성분이 둘인 다이어그램의 끝]
$D$가 교차점 하나와 교차점 없는 원 하나로 된 (O1+ U1+)$\bigcirc$이라 합시다. $\mathfrak{f}_0(D)$, $\mathfrak{f}_1(D)$, $\mathfrak{f}_2(D)$를 구해 보세요.

**답.** 변은 셋이고, 처음 두 행은 O1+ U1+의 행렬 $\begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$이며 셋째 행은 $0$입니다. $\mathfrak{f}_0$은 3차인데 열이 둘뿐이므로 $\{0\}$이고 (3)과 맞습니다. $\mathfrak{f}_1$은 2차 소행렬식들로 생성되고 모두 $0$이므로 $\{0\}$이며 (4)와 맞습니다. $\mathfrak{f}_2$는 성분들로 생성되고 $-1$이 있으므로 환 전체입니다. 이 값은 $\bigcirc\bigcirc$의 $\{0\}$, $\{0\}$, $\mathbb{Z}[t^{\pm 1}]$과 같습니다. 두 다이어그램은 움직임 R1로 동치입니다.
:::

:::check[평면이라는 가정]
(2)의 증명에서 두 다이어그램이 평면이라는 가정은 어디에 필요한가요?

**답.** 필요하지 않습니다. 색칠의 맞대응은 모든 다이어그램에서 있고, 알렉산더 행렬도 모든 다이어그램에서 정의됩니다. 평면이라는 가정은 알렉산더 아이디얼이 원소 하나로 생성된다는 것을 보일 때 처음 나옵니다.
:::
