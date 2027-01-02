---
title: 모스 부등식과 드람 오일러 표수
title_en: "Morse Inequalities and the De Rham Euler Characteristic"
aliases: ["모스 부등식", "강한 모스 부등식", "지표합은 드람 오일러 표수와 같다", "드람 코호몰로지로 쓴 푸앵카레–호프 정리", "Morse inequalities", "strong Morse inequalities", "Poincaré–Hopf theorem for the de Rham Euler characteristic"]
kind: theorem
field: differential-geometry
msc: ["58E05", "57R70", "58A12"]
level: grad
summary: "콤팩트한 다양체 위의 모스 함수에서, 모스 지수가 k 인 임계점의 개수는 k 차 드람 코호몰로지의 차원보다 작지 않고 교대합끼리는 서로 같다는 것을 증명한다. 따라서 벡터장의 영점의 지표의 합은 드람 오일러 표수이다. 방향이나 연결은 가정하지 않는다."
requires: [compact-space, abstract-smooth-manifold, smooth-map-between-abstract-manifolds, smooth-partition-of-unity-on-a-manifold, tangent-bundle-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, whitney-embedding-theorem, vector-field-as-derivation, flow-on-an-abstract-manifold, smooth-orientation-double-cover, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, de-rham-cohomology-of-spheres, cohomology-of-a-finite-quotient, de-rham-cohomology-of-continuous-maps, de-rham-euler-characteristic, real-projective-space-and-grassmannian, quotient-by-a-free-action, hessian-matrix, sylvester-law-of-inertia, nondegenerate-critical-point, morse-lemma, morse-functions-exist, morse-functions-and-index-sum, morse-function-examples, tangent-vector-field-on-a-manifold, index-of-an-isolated-zero, poincare-hopf-theorem, homotopy-equivalence, star-shaped-open-set-in-rn, rank-nullity-theorem]
proof: full
sources:
  - ref: cannas-symplectic-geometry
    loc: "6.4절의 각주 75, p.92; 5.2절과 그 각주 52, p.62–63"
    checked: original
    note: "각주 75는 모스 지수마다의 임계점의 개수가 호몰로지의 차원과 같은 완전 모스 함수를 정의하고, 그때 모스 부등식이 등식이 된다는 것과 모스 지수가 모두 짝수이면 완전하다는 것을 적는다. 각주 52는 임계점의 개수가 호몰로지의 차원의 합보다 작지 않다는 것을 모스 복합체의 호몰로지에서 끌어낸다. 이 항목은 드람 코호몰로지로 진술하고, 마이어–비토리스 완전열로 증명한다."
  - ref: benedetti-differential-topology
    loc: "9.1, Proposition 9.3, p. 178–181; 14.1–14.5, p. 237–242"
    checked: original
    note: "임계점의 둘레에서 모스 좌표로 표준형이 되는 벡터장을 쓰는 것은 p. 179의 적합한 그래디언트와 같은 발상이다. 출처는 임계값을 넘을 때 손잡이를 붙인 것과 미분동형이라는 더 강한 결과를 증명하고, 이 항목은 코호몰로지에 필요한 만큼만 호모토피 동치로 얻는다. 14.1의 교대합 공식은 접다발의 오일러 류로 정한 수에 대한 것이다. 벡터장의 영점의 지표를 더하는 (5)는 p. 239의 Theorem 14.4에 해당하고, 방향을 줄 수 없는 경우는 p. 240–241이 다룬다. 예시 '실사영공간 위의 이차함수'의 함수는 p. 242의 복소사영공간 위의 함수를 실사영공간으로 옮긴 꼴이고, 실사영공간의 값 0과 1도 그 쪽에 있다. p. 241은 극소와 극대가 하나씩인 모스 함수로 구면의 값을 구하고, 예시 '등호가 성립하는 구면과 원환면의 함수'의 앞부분이 이와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$M$은 [[compact-space|콤팩트]]한 $m$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이고 $m \ge 0$이다. $M$은 공집합이어도 되고, 연결이 아니거나 방향을 줄 수 없어도 된다. $H^k$는 [[de-rham-cohomology|드람 코호몰로지]], 오일러 표수 $\chi(M)$은 [[de-rham-euler-characteristic|드람 코호몰로지로 정의한 오일러 표수]], 벡터장과 그 성분은 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]], 접다발 $TM$과 단면은 [[tangent-bundle-of-an-abstract-manifold|접다발]]의 것이다. $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]], 음의 관성지수 $n_-$는 [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 것이고, 공집합 위의 합은 $0$이다.

**모스 함수.** $f \in C^\infty(M)$, $p \in M$이라 하자. $m \ge 1$이면 $p \in O$인 차트 $(O, x)$를 잡는다. $f \circ x^{-1}$의 편미분이 $x(p)$에서 모두 $0$일 때 $p$를 $f$의 **임계점**이라 한다. 이때 $H = \operatorname{Hess}(f \circ x^{-1})(x(p))$가 가역이면 $p$를 **비퇴화** 임계점이라 하고 $n_-(H)$를 그 **모스 지수**라 한다. $m = 0$이면 모든 점을 모스 지수가 $0$인 비퇴화 임계점이라 한다. 임계점이 모두 비퇴화인 $f$를 $M$ 위의 **모스 함수**라 한다.

**영점의 지표.** $X \in \mathfrak{X}(M)$이고 $X_p = 0$이면 $p$를 $X$의 **영점**이라 한다. $p$를 품고 다른 영점을 품지 않는 열린집합이 있으면 $p$는 **고립 영점**이다. 그때 $m \ge 1$이면 $p \in O$인 차트 $(O, x)$를 잡고, $X$의 성분들이 정하는 $x(O) \to \mathbb{R}^m$의 벡터장
$$
X^x = (Xx_1, \dots, Xx_m) \circ x^{-1}
$$
의 $x(p)$에서의 [[index-of-an-isolated-zero|지표]]를 $\operatorname{ind}_p(X)$로 쓴다. $m = 0$이면 $\operatorname{ind}_p(X) = 1$로 둔다.

다음이 성립한다.

1. (ℝᴺ 안의 다양체로 옮기기) 어떤 자연수 $N$에 대하여 매장 $F : M \to \mathbb{R}^N$이 있다. $F$가 그런 매장이면 $F(M)$은 $\mathbb{R}^N$ 안의 콤팩트 다양체이다.
   - (i) 위의 말들은 차트에 따르지 않는다. $p$가 $f$의 임계점, 비퇴화 임계점인 것은 각각 정확히 $F(p)$가 $f \circ F^{-1} : F(M) \to \mathbb{R}$의 [[nondegenerate-critical-point|임계점, 비퇴화 임계점]]일 때이고, 모스 지수도 같다. 그래서 $M$ 위에는 모스 함수가 있고, 모스 함수의 임계점은 유한 개이다.
   - (ii) $X \in \mathfrak{X}(M)$이면 $v(F(p)) = d_pF(X_p)$로 정한 $v$는 $F(M)$ 위의 [[tangent-vector-field-on-a-manifold|매끄러운 접벡터장]]이다. $p$가 $X$의 영점, 고립 영점인 것은 각각 정확히 $F(p)$가 $v$의 영점, 고립 영점일 때이고, 고립 영점이면 $\operatorname{ind}_p(X) = \operatorname{ind}_{F(p)}(v)$이다.
   - (iii) [[poincare-hopf-theorem|지표합]] $I(F(M))$은 $F$에 따르지 않는다. 이것을 $I(M)$으로 쓰고 $M$의 지표합이라 한다.

(2)–(4)에서 $f$는 $M$ 위의 모스 함수이다. 정수 $k \ge 0$에 대하여 모스 지수가 $k$인 $f$의 임계점의 개수를 $c_k$로 쓴다. $k > m$이면 $c_k = 0$이다.

2. (강한 모스 부등식) 모든 $H^k(M)$은 유한차원이다. $b_k = \dim H^k(M)$으로 쓰면 모든 $k \ge 0$에서
   $$
   \begin{aligned}
   &b_k - b_{k-1} + \cdots + (-1)^kb_0 \\
   &\quad \le c_k - c_{k-1} + \cdots + (-1)^kc_0
   \end{aligned}
   $$
   이고, $k \ge m$이면 등호가 성립한다.
3. (모스 부등식) 모든 $k \ge 0$에서 $b_k \le c_k$이다. 따라서 $f$의 임계점은 적어도 $b_0 + \cdots + b_m$개이다. $k \ge 0$이고 $c_{k+1} = 0$이며, $k = 0$이거나 $c_{k-1} = 0$이면 $b_k = c_k$이다. 특히 모스 지수가 모두 짝수이면 모든 $k$에서 $b_k = c_k$이다.
4. (오일러 표수)
   $$
   \chi(M) = \sum_{k=0}^{m} (-1)^kc_k = I(M)
   $$
   이다.
5. (벡터장의 영점) $X \in \mathfrak{X}(M)$의 영점이 유한 개이면 $X$의 영점 전체의 집합 위의 합으로
   $$
   \sum_{X_p = 0} \operatorname{ind}_p(X) = \chi(M)
   $$
   이다. $TM$의 연속인 단면 가운데 어느 점에서도 $0$이 되지 않는 것이 있으면 $\chi(M) = 0$이다.
6. (호모토피 불변) $M'$이 콤팩트한 다양체이고 $M$과 $M'$이 [[homotopy-equivalence|호모토피 동치]]이면 $I(M) = I(M')$이다. 두 차원은 달라도 된다.
:::

:::english
$M$ is a compact smooth manifold of dimension $m \ge 0$. It may be empty, disconnected, or non-orientable. $H^k$ is de Rham cohomology, $\chi(M)$ is the Euler characteristic defined by de Rham cohomology, and vector fields, their components, the tangent bundle $TM$ and sections are those defined earlier. $\operatorname{Hess}$ is the Hessian matrix, $n_-$ is the negative index of inertia, and a sum over the empty set is $0$.

**Morse functions.** Let $f \in C^\infty(M)$ and $p \in M$. If $m \ge 1$, take a chart $(O, x)$ with $p \in O$. We call $p$ a **critical point** of $f$ when all partial derivatives of $f \circ x^{-1}$ vanish at $x(p)$. In that case, if $H = \operatorname{Hess}(f \circ x^{-1})(x(p))$ is invertible, $p$ is a **nondegenerate** critical point and $n_-(H)$ is its **Morse index**. If $m = 0$, every point is called a nondegenerate critical point of Morse index $0$. A function $f$ all of whose critical points are nondegenerate is a **Morse function** on $M$.

**Index of a zero.** If $X \in \mathfrak{X}(M)$ and $X_p = 0$, then $p$ is a **zero** of $X$. It is an **isolated zero** if some open set contains $p$ and no other zero. In that case, if $m \ge 1$, take a chart $(O, x)$ with $p \in O$, and write $\operatorname{ind}_p(X)$ for the index at $x(p)$ of the vector field $x(O) \to \mathbb{R}^m$ given by the components of $X$,
$$
X^x = (Xx_1, \dots, Xx_m) \circ x^{-1}.
$$
If $m = 0$, put $\operatorname{ind}_p(X) = 1$.

The following hold.

1. (Passing to manifolds in $\mathbb{R}^N$) There is an embedding $F : M \to \mathbb{R}^N$ for some natural number $N$. If $F$ is such an embedding, then $F(M)$ is a compact manifold in $\mathbb{R}^N$.
   - (i) The notions above do not depend on the chart. The point $p$ is a critical point, respectively a nondegenerate critical point, of $f$ exactly when $F(p)$ is one of $f \circ F^{-1} : F(M) \to \mathbb{R}$, and the Morse indices agree. Hence there is a Morse function on $M$, and a Morse function has finitely many critical points.
   - (ii) If $X \in \mathfrak{X}(M)$, then $v(F(p)) = d_pF(X_p)$ defines a smooth tangent vector field $v$ on $F(M)$. The point $p$ is a zero, respectively an isolated zero, of $X$ exactly when $F(p)$ is one of $v$, and for an isolated zero $\operatorname{ind}_p(X) = \operatorname{ind}_{F(p)}(v)$.
   - (iii) The index sum $I(F(M))$ does not depend on $F$. We write it $I(M)$ and call it the index sum of $M$.

In (2)–(4), $f$ is a Morse function on $M$. For an integer $k \ge 0$, $c_k$ is the number of critical points of $f$ of Morse index $k$. If $k > m$, then $c_k = 0$.

2. (Strong Morse inequalities) Every $H^k(M)$ is finite-dimensional. With $b_k = \dim H^k(M)$, for every $k \ge 0$,
   $$
   \begin{aligned}
   &b_k - b_{k-1} + \cdots + (-1)^kb_0 \\
   &\quad \le c_k - c_{k-1} + \cdots + (-1)^kc_0,
   \end{aligned}
   $$
   with equality if $k \ge m$.
3. (Morse inequalities) $b_k \le c_k$ for every $k \ge 0$. Hence $f$ has at least $b_0 + \cdots + b_m$ critical points. If $k \ge 0$ and $c_{k+1} = 0$, and if $k = 0$ or $c_{k-1} = 0$, then $b_k = c_k$. In particular, if all Morse indices are even, then $b_k = c_k$ for every $k$.
4. (Euler characteristic)
   $$
   \chi(M) = \sum_{k=0}^{m} (-1)^kc_k = I(M).
   $$
5. (Zeros of vector fields) If $X \in \mathfrak{X}(M)$ has finitely many zeros, then, summing over the set of all zeros of $X$,
   $$
   \sum_{X_p = 0} \operatorname{ind}_p(X) = \chi(M).
   $$
   If $TM$ has a continuous section that vanishes at no point, then $\chi(M) = 0$.
6. (Homotopy invariance) If $M'$ is a compact manifold and $M$ and $M'$ are homotopy equivalent, then $I(M) = I(M')$. The two dimensions may differ.
:::

## 직관

빈 그릇에 물을 천천히 채우듯 높이 $a$를 올리며 $f < a$인 부분만 봅시다. 임계값을 지나지 않는 동안에는 물의 모양이 본질적으로 바뀌지 않습니다. 물의 표면을 벡터장을 따라 아래로 밀어 내려도 되기 때문입니다. 바뀌는 것은 임계점을 지나는 순간뿐이고, 그때 생기는 일은 그 점의 둘레에서만 일어납니다.

모스 지수가 $\lambda$인 임계점을 지날 때 둘레에서 새로 붙는 것은 공 하나입니다. $\lambda \ge 1$이면 이미 있던 부분과 겹치는 곳은 $\lambda - 1$차원 구면과 같은 코호몰로지를 갖습니다. 구면의 $\lambda - 1$차 류가 연결 준동형으로 올라가면 $\lambda$차 코호몰로지가 하나 늘고, 이미 있던 류의 제한이면 $\lambda - 1$차 코호몰로지가 하나 줄어듭니다. $\lambda = 1$이면 두 점에서 값이 다른 함수의 류가 그 몫을 하고, 조각 둘이 이어지거나 고리가 하나 생깁니다. 어느 쪽인지는 $f$만 보아서는 모르지만 교대합에는 어느 쪽이든 $(-1)^\lambda$만큼이 더해집니다. $\lambda = 0$이면 겹치는 곳이 없고 새 조각이 하나 생깁니다.

(3)은 늘어난 것만 세어 얻은 상계이고, (4)는 늘어난 것과 줄어든 것을 함께 센 등식입니다. (2)는 둘을 모두 담고 있습니다. $k$차까지의 교대합에서 (2)의 양쪽의 차이는, 모스 지수가 $k + 1$인 임계점을 지날 때 줄어든 $k$차의 류의 개수입니다. 그래서 한쪽으로만 부등식이 생기고, 모스 지수가 $k + 1$인 임계점이 없으면 등식이 됩니다.

미분위상 입문에서는 지표합 $I(M)$이 벡터장에도 모스 함수에도 따르지 않는다는 것까지 알았습니다. 여기서 새로 얻은 것은 그 수가 미분형식만으로 정한 $\chi(M)$과 같다는 것입니다. 증명은 다양체 위의 적분을 쓰지 않고, 지표도 방향 없이 정해지므로 방향을 가정하지 않아도 됩니다. 단체 복합체의 [[euler-characteristic-of-a-complex|오일러 지표]]와의 비교는 이 강의에서 다루지 않습니다.

## 증명

:::idea
$f$의 값을 줄이는 벡터장을, 임계점의 둘레에서는 모스 좌표로 $(2u, -2v)$가 되게 만든다. 임계값 $c$를 넘을 때 $\{f < c + \varepsilon\}$을, 임계점으로 내려가는 점들을 뺀 열린집합 $U$와 임계점을 중심으로 하는 작은 공들의 합집합 $V$로 나눈다. $U$는 흐름을 따라 $\{f < c - \varepsilon\}$으로 줄어들고, $U \cap V$의 조각은 구면으로 줄어든다. 마이어–비토리스 완전열에서 차원을 센다.
:::

:::hint
모스 좌표 $(u, v)$에서 $f = c - |u|^2 + |v|^2$이라 하자. 흐름이 $(e^{2t}u, e^{-2t}v)$일 때, 시간이 가도 $f$가 $c$ 아래로 내려가지 않는 점은 어떤 점인가?
:::

:::hint
반지름 $\sqrt{\varepsilon}$인 공에서 $u = 0$인 점을 뺀 것은 어떤 구면으로 줄어드는가? $\lambda = 0$이면 무엇이 남는가?
:::

:::hint
$k$차까지의 교대합을 완전열로 계산하면 연결 준동형 $H^k(U \cap V) \to H^{k+1}$의 상의 차원이 하나 남는다. 그것은 모스 지수가 $k + 1$인 임계점의 개수보다 클 수 없다.
:::

:::proof
**(1).** 매장은 [[whitney-embedding-theorem|휘트니의 매장 정리]]의 (3)에 의해 있다. $F$가 매장이면 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 (6)에 의해 $F(M)$은 $\mathbb{R}^N$ 안의 다양체이고 $F : M \to F(M)$은 미분동형이며, $F(M)$은 콤팩트하다. 매끄러운 함수라는 말은 $F(M)$에서 두 뜻이 같다(일치의 (2)의 (i)).

$m = 0$이면 두 쪽 모두 모든 점이 모스 지수가 $0$인 비퇴화 임계점이고 지표가 $1$인 고립 영점이다. $m \ge 1$이고 $(O, x)$가 $M$의 차트라 하자. [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (ii)에 의해 $x \circ F^{-1}$은 $F(M)$의 차트이므로 일치의 (2)의 (ii)에 의해 $\psi = F \circ x^{-1} : x(O) \to F(M)$은 국소 매개화이고
$$
(f \circ F^{-1}) \circ \psi = f \circ x^{-1}
$$
이다.

(i) 비퇴화 임계점과 모스 지수의 (1)에 의해, $F(p)$가 $f \circ F^{-1}$의 임계점인 것은 정확히 $f \circ x^{-1}$의 편미분이 $x(p)$에서 모두 $0$일 때이다. 비퇴화와 모스 지수를 정하는 헤세 행렬도 양쪽에서 같다. $F(M)$에서의 말이 매개화에 따르지 않으므로 $M$에서의 말은 차트에 따르지 않는다. $F(M)$ 위에 모스 함수가 있다는 것은 [[morse-functions-exist|모스 함수는 많다]]의 (4)이고, 임계점이 유한 개인 것은 비퇴화 임계점과 모스 지수의 (5)이다.

(ii) 도함수로 본 벡터장과 리 괄호의 (4)의 (ii)에 의해 $F_*X$는 $F(M)$ 위의 벡터장이고, 포함사상 $F(M) \to \mathbb{R}^N$의 미분은 $(F_*X)_{F(p)}$를 $v(F(p))$로 보낸다. 그러므로 일치의 (3)과 (5)의 (ii)에 의해 $v$는 매끄러운 접벡터장이다. $d_pF$가 단사이므로 영점끼리 대응하고, $F$가 위상동형사상이므로 고립 영점끼리 대응한다. $\frac{\partial}{\partial x_i}\big|_p$를 $d_pF$로 보내면 $\partial_i\psi(x(p))$이므로 $u \in x(O)$에서
$$
v(\psi(u)) = D\psi(u)\,X^x(u)
$$
이다. 곧 $X^x$는 다양체 위의 매끄러운 접벡터장에서 $v$를 $\psi$로 옮긴 벡터장이고, 지표의 정의가 같다. $v$의 지표가 매개화에 따르지 않으므로 $X$의 지표도 차트에 따르지 않는다.

(iii) $F'$도 매장이면 $F' \circ F^{-1} : F(M) \to F'(M)$은 미분동형이므로 지표의 합은 벡터장에 따르지 않는다의 (3)에 의해 $I(F(M)) = I(F'(M))$이다.

**(2)의 준비.** 다양체 $Y$의 코호몰로지가 모두 유한차원일 때 정수 $k \ge 0$에 대하여
$$
A_k(Y) = \sum_{i=0}^{k} (-1)^{k-i}\dim H^i(Y)
$$
로 쓰고, $0 \le \lambda \le m$인 정수 $\lambda$에 대하여 $k \ge \lambda$이면 $e_k(\lambda) = (-1)^{k-\lambda}$, $k < \lambda$이면 $e_k(\lambda) = 0$이라 하자. $f$의 임계점 전체에서 $e_k$를 더하면 $C_k = c_k - c_{k-1} + \cdots + (-1)^kc_0$이다. 보일 것은 $A_k(M) \le C_k$이고 $k \ge m$이면 같다는 것이다.

$M = \emptyset$이면 모든 수가 $0$이다. $m = 0$이면 콤팩트하고 모든 점이 열린집합이므로 $M$은 유한집합이고, 드람 코호몰로지의 (4)와 (1)에 의해 $A_k(M) = (-1)^k\#M = C_k$이다. 이제 $m \ge 1$이고 $M \ne \emptyset$이라 하자. $a \in \mathbb{R}$에 대하여 $M_a = \{q \in M : f(q) < a\}$로 쓴다. 이것은 열린집합이다.

**모스 좌표.** $f$의 임계점을 $p_1, \dots, p_\nu$, 그 모스 지수를 $\lambda_1, \dots, \lambda_\nu$라 하자. 서로 만나지 않는 열린집합을 하나씩 그 둘레에 잡고, $F(M)$ 위의 $f \circ F^{-1}$에 [[morse-lemma|모스 보조정리]]의 (1)을 쓴다. 얻은 국소 매개화의 정의역을 가장 작은 반지름에 맞추어 줄이고 $F$와 합성하면, $\rho > 0$과, 서로 만나지 않는 정의역을 갖고 상이 $B(0, \rho)$인 차트 $y_i : O_i \to B(0, \rho)$가 있어 $y_i(p_i) = 0$이고
$$
f(q) = f(p_i) - |u|^2 + |v|^2
$$
이다. 여기서 $y_i(q) = (u, v)$이고 $u$는 처음 $\lambda_i$개의 좌표, $v$는 나머지 $m - \lambda_i$개의 좌표이며 $|\cdot|$은 유클리드 노름이다. $\lambda_i = 0$이면 $u$가 없고 $|u| = 0$으로 읽으며, $\lambda_i = m$이면 $v$가 그렇다. $0 < t \le \rho$이면 $B_i(t) = y_i^{-1}(B(0, t))$로 쓴다.

**아래로 흐르는 벡터장.** $O_i$에서 $y_i$에 관한 성분이 $(2u, -2v)$인 벡터장을 $X_i$라 하면
$$
X_if = -4|u|^2 - 4|v|^2
$$
이고, 이것은 $p_i$에서만 $0$이다. $g = f \circ F^{-1}$의 접그래디언트에 음의 부호를 붙인 접벡터장을 일치의 (5)의 (ii)와 도함수로 본 벡터장과 리 괄호의 (4)의 (ii)로 $M$에 옮긴 것을 $G \in \mathfrak{X}(M)$이라 하자. 접그래디언트의 정의에 의해 $(Gf)(q) = -\lVert \operatorname{grad}_{F(M)}g(F(q)) \rVert^2$이고, 모스 함수는 많다의 (1)의 (i)에 의해 이것은 임계점에서만 $0$이다.

$y_i^{-1}(C(0, \rho/2))$는 매끄러운 다양체의 (3)의 (ii)에 의해 $M$에서 닫혀 있다. [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (3)에 의해 이 집합에서 $1$이고 $\operatorname{supp}\beta_i \subseteq O_i$이며 $0 \le \beta_i \le 1$인 $\beta_i \in C^\infty(M)$이 있다. $\beta_iX_i$를 $O_i$ 밖에서 $0$으로 늘려
$$
\begin{aligned}
X &= \sum_{i=1}^{\nu} \beta_iX_i \\
&\quad + \Bigl(1 - \sum_{i=1}^{\nu} \beta_i\Bigr)G
\end{aligned}
$$
로 둔다. $\beta_iX_i$는 $O_i$와 $M - \operatorname{supp}\beta_i$에서 매끄러우므로 $X \in \mathfrak{X}(M)$이다. $O_i$들이 만나지 않으므로 계수는 모두 $0$ 이상이고 합이 $1$이다. 따라서 다음이 성립한다.

- (ㄱ) 모든 점에서 $Xf \le 0$이고, 임계점이 아닌 점에서 $Xf < 0$이다.
- (ㄴ) $B_i(\rho/2)$에서 $X$의 $y_i$에 관한 성분은 $(2u, -2v)$이다.

$M$이 콤팩트하므로 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (5)에 의해 $X$는 완비이고 그 흐름 $\theta : \mathbb{R} \times M \to M$은 매끄럽다. 그 항목의 (2)와 (ㄱ)에 의해 $f(\theta_t(q))$는 $t$가 커질 때 늘지 않는다. $q$가 임계점이 아니면 $t = 0$에서의 미분계수가 음수이므로 $f(q)$는 $f$의 최댓값도 최솟값도 아니다. 그러므로 $f$는 임계점에서 최댓값과 최솟값을 갖는다.

- (ㄷ) $z \in O_i$이고 $y_i(z) = (u_0, v_0)$이라 하자. $I$가 $0$을 품는 구간이고 모든 $t \in I$에서 $|e^{2t}u_0|^2 + |e^{-2t}v_0|^2 < \rho^2/4$이면, 모든 $t \in I$에서 $\theta_t(z) = y_i^{-1}(e^{2t}u_0, e^{-2t}v_0)$이다.

이 부등식은 $I$를 포함하는 어떤 열린구간에서 성립하고, 거기에서 오른쪽은 (ㄴ)에 의해 $X$의 적분곡선이다. 그래서 (ㄷ)은 벡터장의 흐름의 (1)의 유일성이다.

**흐름을 따라 줄이기.** $\alpha \in \mathbb{R}$이고 $Y \subseteq M$이 $M_\alpha$를 포함하는 열린집합이며 다음을 만족한다고 하자.

- (가) $q \in Y$이고 $t \ge 0$이면 $\theta_t(q) \in Y$이다.
- (나) $q \in Y$마다 $f(\theta_t(q)) < \alpha$인 $t \ge 0$이 있다.

그러면 포함사상 $M_\alpha \to Y$는 [[homotopy-invariance-of-de-rham-cohomology|매끄러운 호모토피 동치]]이고, 따라서 모든 $k$에서 $H^k(Y) \cong H^k(M_\alpha)$이다.

증명. $q \in Y$에서 $h(q)$를 $f(\theta_t(q)) < \alpha$인 $t \ge 0$ 전체의 하한이라 하자. $q$에서 이 부등식을 만족하는 $t$는 $q$의 어떤 근방의 모든 점에서도 부등식을 만족하므로 $h$는 그 근방에서 $t$ 이하이다. 단위분할의 (4)를 다양체 $Y$에 쓰면 모든 점에서 $\tau > h$이고 $\tau \ge 1$인 $\tau \in C^\infty(Y)$가 있다. $f$의 값은 흐름을 따라 늘지 않으므로 $f(\theta_{\tau(q)}(q)) < \alpha$이다. 그래서 $\phi(q) = \theta_{\tau(q)}(q)$는 매끄러운 사상 $\phi : Y \to M_\alpha$이다. $(t, q)$를 $\theta_{t\tau(q)}(q)$로 보내는 매끄러운 사상 $\mathbb{R} \times Y \to M$에서 $Y$의 역상 $E$는 열린집합이고, (가)에 의해 $[0, 1] \times Y$를 포함한다. 이 사상을 $E$에 제한한 것은 $t = 0$에서 항등사상, $t = 1$에서 $\phi$이므로 호모토피 불변성의 (3)의 (i)에 의해 $\phi$를 $Y$로 가는 사상으로 본 것은 $Y$의 항등사상과 매끄럽게 호모토픽이다. $f$의 값이 늘지 않으므로 $M_\alpha$도 (가)를 만족하고, 같은 식을 $\mathbb{R} \times M_\alpha$에서 쓰면 $\phi|_{M_\alpha}$는 $M_\alpha$의 항등사상과 매끄럽게 호모토픽이다. 코호몰로지에 관한 결론은 그 항목의 (4)의 (i)이다.

**임계값이 없는 구간.** $\alpha < \alpha'$이고 $[\alpha, \alpha']$에 $f$의 임계값이 없으면 $H^k(M_{\alpha'}) \cong H^k(M_\alpha)$이다. $Y = M_{\alpha'}$으로 두자. (가)는 분명하다. $K = f^{-1}([\alpha, \alpha'])$은 콤팩트하고 거기에서 $Xf < 0$이므로, $K$에서 $Xf \le -\mu$인 $\mu > 0$이 있다($K = \emptyset$이면 $\mu = 1$로 둔다). $q \in Y$이고 $t_0 = (\alpha' - \alpha)/\mu$라 하자. 모든 $t \in [0, t_0]$에서 $f(\theta_t(q)) \ge \alpha$라면 그동안 $\theta_t(q) \in K$이므로 $f(\theta_{t_0}(q)) \le f(q) - \mu t_0 < \alpha$가 되어 모순이다. 그러므로 (나)도 성립한다.

**임계값 하나를 넘기.** $c$가 $f$의 임계값이고 $\varepsilon > 0$, $8\varepsilon < \rho^2$이며 $[c - \varepsilon, c + \varepsilon]$에 $c$가 아닌 임계값이 없다고 하자. 값이 $c$인 임계점이 $p_1, \dots, p_\kappa$가 되도록 번호를 다시 붙인다. 다음을 보인다.

- (ㄹ) $M_{c-\varepsilon}$의 코호몰로지가 모두 유한차원이면 $M_{c+\varepsilon}$도 그렇고, 모든 $k \ge 0$에서
  $$
  \begin{aligned}
  &A_k(M_{c+\varepsilon}) \\
  &\quad \le A_k(M_{c-\varepsilon}) + \sum_{j=1}^{\kappa} e_k(\lambda_j)
  \end{aligned}
  $$
  이다.

$1 \le j \le \kappa$일 때 $V_j = B_j(\sqrt{\varepsilon})$이라 하고, $V_j$에서 $u = 0$인 점 전체를 $D_j$라 하자. $V_j$에서 $f = c - |u|^2 + |v|^2 < c + \varepsilon$이므로 $V_j \subseteq M_{c+\varepsilon}$이다. $\sqrt{\varepsilon} < \rho$이므로 $L_j = y_j^{-1}\{(0, v) : |v|^2 \le \varepsilon\}$은 콤팩트하고 $M$에서 닫혀 있다. $L_j$에서 $f = c + |v|^2$이므로 $D_j = L_j \cap M_{c+\varepsilon}$이고, $D_j$는 $M_{c+\varepsilon}$에서 닫혀 있다. 그러므로
$$
\begin{aligned}
U &= M_{c+\varepsilon} - (D_1 \cup \cdots \cup D_\kappa), \\
V &= V_1 \cup \cdots \cup V_\kappa
\end{aligned}
$$
는 열린집합이고 $U \cup V = M_{c+\varepsilon}$이다. $V_j$들은 서로 만나지 않으므로 $W_j = V_j - D_j$로 두면 $U \cap V = W_1 \cup \cdots \cup W_\kappa$이고 이것도 서로 만나지 않는다.

*$U$의 코호몰로지.* $U$가 $\alpha = c - \varepsilon$에서 (가)와 (나)를 만족함을 보인다. $D_j$에서 $f \ge c$이므로 $M_{c-\varepsilon} \subseteq U$이다.

(가) $q \in U$, $t \ge 0$이고 $z = \theta_t(q)$라 하자. $f(z) \le f(q) < c + \varepsilon$이므로, $U$에 들지 않는다면 어떤 $j$에서 $z \in D_j$이다. $y_j(z) = (0, v_0)$, $|v_0|^2 < \varepsilon$이라 쓴다. $e^{2t}|v_0| < \sqrt{\varepsilon}$이면 $\sqrt{\varepsilon} < \rho/2$이므로 (ㄷ)에 의해 $q = \theta_{-t}(z) = y_j^{-1}(0, e^{2t}v_0) \in D_j$가 되어 모순이다. 아니면 $v_0 \ne 0$이고 $e^{2t_1}|v_0| = \sqrt{\varepsilon}$인 $t_1 \in [0, t]$가 있으며, (ㄷ)에 의해 $\theta_{-t_1}(z) = y_j^{-1}(0, e^{2t_1}v_0)$에서 $f$의 값은 $c + \varepsilon$이다. 그런데 이 점은 $\theta_{t-t_1}(q)$이므로 그 값은 $f(q)$ 이하이고 $c + \varepsilon$보다 작다. 모순이다.

(나) $q \in U$라 하자. $f^{-1}([c - \varepsilon, c + \varepsilon])$에서 $B_1(\sqrt{\varepsilon/2}), \dots, B_\kappa(\sqrt{\varepsilon/2})$를 뺀 집합 $K$는 콤팩트하고 임계점을 품지 않으므로, $K$에서 $Xf \le -\mu$인 $\mu > 0$이 있다($K = \emptyset$이면 $\mu = 1$로 둔다). $t_0 = 2\varepsilon/\mu$라 하자. 모든 $t \in [0, t_0]$에서 $\theta_t(q) \in K$라면 $f(\theta_{t_0}(q)) \le f(q) - 2\varepsilon < c - \varepsilon$이 되어 모순이다. 그래서 $\theta_t(q) \notin K$인 $t \in [0, t_0]$이 있다. 이 점에서 $f < c - \varepsilon$이면 (나)가 성립한다. 아니면 이 점은 어떤 $B_j(\sqrt{\varepsilon/2})$에 든다. 이 점을 $z$, $y_j(z) = (u_0, v_0)$이라 하면 (가)에 의해 $z \in U$이므로 $u_0 \ne 0$이다. $|u_0|^2 < \varepsilon/2$이므로 $e^{4t_1}|u_0|^2 = 3\varepsilon/2$인 $t_1 > 0$이 있다. $0 \le t \le t_1$이면
$$
\begin{aligned}
&|e^{2t}u_0|^2 + |e^{-2t}v_0|^2 \\
&\quad < \tfrac{3}{2}\varepsilon + \tfrac{1}{2}\varepsilon = 2\varepsilon < \tfrac{1}{4}\rho^2
\end{aligned}
$$
이므로 (ㄷ)을 쓸 수 있고
$$
\begin{aligned}
f(\theta_{t_1}(z)) &= c - \tfrac{3}{2}\varepsilon + |e^{-2t_1}v_0|^2 \\
&< c - \varepsilon
\end{aligned}
$$
이다. 흐름을 따라 $q$에서 $z$를 거쳐 이 점에 이르므로 (나)가 성립한다.

그러므로 모든 $i$에서 $H^i(U) \cong H^i(M_{c-\varepsilon})$이다.

*$V_j$와 $W_j$의 코호몰로지.* $V_j$는 열린 공과 미분동형이므로 [[star-shaped-open-set-in-rn|별 모양 열린집합]]의 (1)과 드람 코호몰로지의 (6)에 의해 $H^0(V_j)$는 $[1]$이 생성하는 $1$차원 공간이고 나머지는 $\{0\}$이다. $\lambda_j = 0$이면 $u$가 없으므로 $D_j = V_j$이고 $W_j = \emptyset$이다.

$\lambda_j \ge 1$이라 하고 $\lambda = \lambda_j$로 쓰자. $W_j$는
$$
P = \{(u, v) \in B(0, \sqrt{\varepsilon}) : u \ne 0\}
$$
와 미분동형이다. $\eta : \mathbb{S}^{\lambda-1} \to P$를 $\eta(w) = (\frac{1}{2}\sqrt{\varepsilon}\,w, 0)$으로, $\xi : P \to \mathbb{S}^{\lambda-1}$을 $\xi(u, v) = |u|^{-1}u$로 정하면 둘 다 매끄럽고(일치의 (2)의 (i)) $\xi \circ \eta$는 항등사상이다. $\mathbb{R} \times P$에서
$$
\begin{aligned}
&(t, (u, v)) \to \Bigl((1 - t)u \\
&\quad + \frac{t\sqrt{\varepsilon}}{2|u|}\,u,\ (1 - t)v\Bigr)
\end{aligned}
$$
를 생각한다. $0 \le t \le 1$이면 이 점은 공의 두 점 $(u, v)$와 $\eta(\xi(u, v))$를 잇는 선분 위에 있고 첫 성분은 $u$의 양의 실수배이므로 $P$의 점이다. $P$의 역상은 $[0, 1] \times P$를 포함하는 열린집합이므로 호모토피 불변성의 (3)의 (i)에 의해 $\eta \circ \xi$는 $P$의 항등사상과 매끄럽게 호모토픽이고, $H^i(W_j) \cong H^i(\mathbb{S}^{\lambda-1})$이다. [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)에 의해 이것은 $\lambda = 1$이면 $i = 0$에서 $2$차원이고 나머지에서 $\{0\}$이며, $\lambda \ge 2$이면 $i = 0$과 $i = \lambda - 1$에서 $1$차원이고 나머지에서 $\{0\}$이다.

따라서 $\dim H^i(V_j) - \dim H^i(W_j)$는 $\lambda_j = 0$이면 $i = 0$에서 $1$, $\lambda_j \ge 1$이면 $i = \lambda_j - 1$에서 $-1$이고 나머지 $i$에서 $0$이다. $\lambda_j = k + 1$이면 $g_j = 1$, 아니면 $g_j = 0$이라 하자. 모든 $k \ge 0$에서
$$
A_k(V_j) - A_k(W_j) = e_k(\lambda_j) - g_j
$$
이다. $\lambda_j = 0$이면 양쪽이 $(-1)^k$이다. $\lambda_j \ge 1$이면 왼쪽은 $k \ge \lambda_j - 1$일 때 $(-1)^{k-\lambda_j}$, 아니면 $0$이고, $k = \lambda_j - 1$일 때의 값 $-1$이 $-g_j$이다.

*차원 세기.* 순서쌍 $(U, V)$에 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]을 쓴다. $W = U \cap V$라 하자. 서로소 합집합의 코호몰로지는 드람 코호몰로지의 (5)에 의해 직합이므로 $U$, $V$, $W$의 코호몰로지는 모두 유한차원이고, 완전열의 (7)의 (i)에 의해 $M_{c+\varepsilon}$도 그렇다. $i$차에서 $r$, $s$, $\delta$의 상의 차원을 $r_i$, $s_i$, $d_i$라 하고 $d_{-1} = 0$으로 둔다. 완전성과 [[rank-nullity-theorem|차원 정리]]에 의해
$$
\begin{aligned}
&\dim H^i(M_{c+\varepsilon}) = d_{i-1} + r_i, \\
&\dim H^i(U) + \dim H^i(V) \\
&\quad = r_i + s_i, \\
&\dim H^i(W) = s_i + d_i
\end{aligned}
$$
이다. $(-1)^{k-i}$을 곱해 $i = 0, \dots, k$에서 더하면 $r_i$와 $s_i$가 지워지고
$$
\begin{aligned}
&A_k(M_{c+\varepsilon}) - A_k(U) \\
&\qquad - A_k(V) + A_k(W) \\
&\quad = \sum_{i=0}^{k} (-1)^{k-i}(d_{i-1} + d_i) \\
&\quad = d_k
\end{aligned}
$$
이다. 끝으로 $d_k \le g_1 + \cdots + g_\kappa$임을 보인다. $\delta$의 핵은 $s$의 상이고, $\zeta \in H^k(V)$에서 $s(0, -\zeta) = \zeta|_W$이므로 $H^k(V)$의 원소의 제한을 모두 포함한다. 그래서 $d_k$는 $H^k(W_j)$를 $H^k(V_j)$에서 제한한 것들로 나눈 몫의 차원을 $j$에 대해 더한 것 이하이다. $k \ge 1$이면 $H^k(W_j)$는 $\lambda_j = k + 1$일 때 $1$차원이고 아니면 $\{0\}$이다. $k = 0$이면 $\lambda_j = 0$일 때 $H^0(W_j) = \{0\}$이고, $\lambda_j \ge 1$일 때에는 $W_j \ne \emptyset$이므로 제한들은 $[1] \ne 0$을 포함하여 몫은 $\lambda_j = 1$에서 $1$차원 이하, $\lambda_j \ge 2$에서 $\{0\}$이다. 어느 경우에나 몫의 차원은 $g_j$ 이하이다.

모으면
$$
\begin{aligned}
&A_k(M_{c+\varepsilon}) = A_k(U) \\
&\qquad + \sum_{j=1}^{\kappa} \bigl(e_k(\lambda_j) - g_j\bigr) + d_k \\
&\quad \le A_k(M_{c-\varepsilon}) + \sum_{j=1}^{\kappa} e_k(\lambda_j)
\end{aligned}
$$
이고 (ㄹ)이 증명되었다.

**(2).** $f$의 임계값을 $a_1 < \cdots < a_n$이라 하자. $8\varepsilon < \rho^2$이고 $1 \le i < n$인 모든 $i$에서 $2\varepsilon < a_{i+1} - a_i$인 $\varepsilon > 0$을 잡는다. $f$가 임계점에서 최솟값과 최댓값을 가지므로 $M_{a_1-\varepsilon} = \emptyset$이고 $M_{a_n+\varepsilon} = M$이다. $\emptyset$에서 시작해 $a_1, \dots, a_n$에서 차례로 (ㄹ)을 쓰고, $a_i + \varepsilon$에서 $a_{i+1} - \varepsilon$까지는 임계값이 없는 구간의 결과를 쓴다. $M$의 코호몰로지는 모두 유한차원이고, 모든 $k \ge 0$에서
$$
A_k(M) \le \sum_{i=1}^{\nu} e_k(\lambda_i) = C_k
$$
이다. $k \ge m$이면 $b_{k+1} = 0$이고 $c_{k+1} = 0$이므로 $A_{k+1}(M) = -A_k(M)$, $C_{k+1} = -C_k$이다. $k + 1$에서의 부등식이 $A_k(M) \ge C_k$를 주므로 등호가 성립한다.

**(3).** $A_k = A_k(M)$으로 줄여 쓰고 $A_{-1} = C_{-1} = 0$으로 둔다. 모든 $k \ge 0$에서 $b_k = A_k + A_{k-1}$이고 $c_k = C_k + C_{k-1}$이므로 (2)에서 $b_k \le c_k$를 얻는다. 더하면 개수에 대한 주장이다.

$c_{k+1} = 0$이면 $b_{k+1} = 0$이므로 (2)의 끝에서처럼 $A_k = C_k$이다. $k \ge 1$이고 $c_{k-1} = 0$이면 $b_{k-1} = 0$이므로 $A_{k-1} = -A_{k-2} \ge -C_{k-2} = C_{k-1}$이 되어 $A_{k-1} = C_{k-1}$이다($k = 1$이면 $A_{-1} = C_{-1} = 0$이다). $k = 0$이면 $A_{k-1} = C_{k-1}$은 약속이다. 그러므로 $b_k = A_k + A_{k-1} = C_k + C_{k-1} = c_k$이다. 모스 지수가 모두 짝수이면, $k$가 짝수일 때 이 조건이 성립하고 $k$가 홀수일 때 $b_k \le c_k = 0$이다.

**(4).** (2)에서 $k = m$으로 두고 $(-1)^m$을 곱하면 첫 등식이다. 둘째 등식은 (1)의 (i)과, $F(M)$ 위의 모스 함수 $f \circ F^{-1}$에 대한 [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (2)이다.

**(5).** $v$가 (1)의 (ii)의 것이면 지표의 합은 벡터장에 따르지 않는다의 (2)에 의해 $X$의 영점의 지표의 합은 $I(F(M)) = I(M)$이고, (4)에 의해 이것은 $\chi(M)$이다. (1)에 의해 $M$ 위에는 모스 함수가 있으므로 (4)를 쓸 수 있다.

$X$가 $0$이 되지 않는 연속 단면이라 하자. $(p, w)$를 $d_pF(w)$로 보내는 $TM \to \mathbb{R}^N$은 접다발의 (2)와 $\mathbb{R}^N$의 차트에 의해 연속이므로 $v(F(p)) = d_pF(X_p)$는 연속이고, $d_pF$가 단사이므로 $v$에는 영점이 없다. $v(F(p))$가 $F(M)$의 접벡터인 것은 일치의 (3)이다. 지표의 합은 벡터장에 따르지 않는다의 (4)에 의해 $I(M) = 0$이다.

**(6).** [[de-rham-cohomology-of-continuous-maps|연속사상과 드람 코호몰로지의 위상 불변성]]의 (3)에 의해 모든 $k$에서 $\dim H^k(M) = \dim H^k(M')$이므로 $\chi(M) = \chi(M')$이고, (4)를 두 다양체에 쓴다.
:::

## 예시와 반례

:::example[등호가 성립하는 구면과 원환면의 함수]
$n \ge 1$일 때 $\mathbb{S}^n$ 위의 함수 $x_{n+1}$은 모스 지수가 $0$과 $n$인 임계점을 하나씩 갖습니다([[morse-function-examples|모스 함수의 예]]의 (1)과 이 항목의 (1)의 (i)). [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)에 의해 $b_0 = b_n = 1$이고 나머지는 $0$이므로 모든 $k$에서 $b_k = c_k$이고 $\chi(\mathbb{S}^n) = 1 + (-1)^n$입니다.

원 둘의 곱에서 각 원의 첫째 좌표를 더한 함수는 모스 지수가 $0$, $1$, $2$인 임계점을 차례로 $1$, $2$, $1$개 갖습니다(같은 항목의 (5)). $b_0, b_1, b_2$도 $1, 2, 1$이고 $\chi = 1 - 2 + 1 = 0$입니다. 원 $n$개의 곱에서는 $b_k$와 $c_k$가 모두 이항계수 $C(n, k)$입니다.
:::

:::example[실사영공간 위의 이차함수]
$n \ge 1$이라 하고 [[real-projective-space-and-grassmannian|실사영공간]] $\mathbb{R}\mathrm{P}^n$ 위에서
$$
f([z]) = \sum_{i=1}^{n+1} i\,z_i^2, \quad z \in \mathbb{S}^n
$$
으로 둡니다. 표준 몫사상 $q : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 국소 미분동형이므로([[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (1), (2), (6)) $f$는 매끄럽고, $f$의 임계점과 모스 지수는 $f \circ q$의 것을 $q$로 보낸 것입니다. 모스 함수의 예의 (2)에 의해 $f \circ q$의 임계점은 $e_i$와 $-e_i$이고 모스 지수는 $i - 1$입니다. 그러므로 $f$의 임계점은 $[e_1], \dots, [e_{n+1}]$이고 $c_0 = \cdots = c_n = 1$입니다. (4)에서 $\chi(\mathbb{R}\mathrm{P}^n)$은 $n$이 짝수이면 $1$, 홀수이면 $0$입니다.

[[cohomology-of-a-finite-quotient|유한군으로 나눈 몫의 드람 코호몰로지]]의 (4)에 의해 $\mathbb{R}\mathrm{P}^2$에서는 $b_0, b_1, b_2$가 $1, 0, 0$입니다. $b_1 < c_1$이고 $b_2 < c_2$이지만 교대합은 둘 다 $1$입니다. 모스 지수가 $2$인 점을 지날 때, 모스 지수가 $1$인 점에서 생긴 $1$차의 류가 사라진 것입니다. $\mathbb{R}\mathrm{P}^2$에는 방향을 줄 수 없습니다([[smooth-orientation-double-cover|방향을 모은 두 겹 피복]]의 (6)).
:::

:::counterexample[원환면에서 퇴화 임계점이 있는 함수]
원 둘의 곱 위에서 $f = z_2 + w_2 + z_1w_2 + z_2w_1$로 둡니다. $z = (\cos s, \sin s)$, $w = (\cos t, \sin t)$이면 $f = \sin s + \sin t + \sin(s + t)$입니다. 임계점에서는
$$
\cos s = \cos t = -\cos(s + t)
$$
입니다. $\cos s = \cos t$이면 $2\pi$의 배수를 더하는 것을 빼고 $t = -s$이거나 $t = s$입니다. 앞의 것에서는 $\cos s = -1$이고, 뒤의 것에서는 $2\cos^2 s + \cos s - 1 = 0$이므로 $\cos s$는 $\frac{1}{2}$이거나 $-1$입니다. 따라서 임계점은 $(s, t)$가 $(\frac{\pi}{3}, \frac{\pi}{3})$, $(-\frac{\pi}{3}, -\frac{\pi}{3})$, $(\pi, \pi)$인 셋뿐이고, $b_0 + b_1 + b_2 = 4$보다 적습니다. 마지막 점에서 헤세 행렬은 영행렬이므로 $f$는 모스 함수가 아닙니다. 모스 함수가 아니면 임계점의 개수가 $b_0 + \cdots + b_m$보다 적을 수 있습니다.
:::

:::counterexample[콤팩트가 아닌 실수 직선]
$\mathbb{R}$ 위의 함수 $f(x) = x$에는 임계점이 없고, $x$마다 $1$을 주는 벡터장에는 영점이 없습니다. 그러나 $b_0 = 1$이고 $\chi(\mathbb{R}) = 1$입니다. 그래서 (3)의 부등식 $b_0 \le c_0$과, 지수의 교대합이나 지표의 합이 $\chi$와 같다는 (4)와 (5)의 등식이 성립하지 않습니다. 이 $f$에서 $\{f < a\}$는 어떤 $a$에서도 공집합이 아니어서, 빈 집합에서 시작해 쌓아 올리는 셈을 할 수 없습니다.
:::

## 확인 질문

:::check[클라인 병 위의 모스 함수에는 임계점이 적어도 몇 개 있는가?]
적어도 넷입니다. [[cohomology-of-a-finite-quotient|유한군으로 나눈 몫의 드람 코호몰로지]]의 (5)에 의해 $b_0, b_1, b_2$가 $1, 1, 0$이므로 (3)만으로는 적어도 둘입니다. (4)에서 $c_0 - c_1 + c_2 = 0$이고, [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (3)의 (ii)에 의해 $c_0 \ge 1$, $c_2 \ge 1$이므로 $c_1 = c_0 + c_2 \ge 2$입니다.
:::

:::check[콤팩트한 $5$차원 다양체 위에 임계점이 둘이고 모스 지수가 $0$과 $5$인 모스 함수가 있다. 이 다양체의 드람 코호몰로지의 차원은 얼마인가?]
$b_0 = b_5 = 1$이고 나머지는 $0$입니다. $c_0 = c_5 = 1$이고 다른 $c_k$는 모두 $0$이므로 $k = 0$과 $k = 5$에서 (3)의 등호 조건이 성립하고, 나머지 $k$에서는 $b_k \le c_k = 0$입니다. $5$차원 구면의 것과 같습니다.
:::
