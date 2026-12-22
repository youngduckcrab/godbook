---
title: 단체 근사의 합성
title_en: Composition of Simplicial Approximations
aliases: [합성함수의 단체 근사, simplicial approximation of a composite]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 두 연속함수의 합성의 단체 근사를 각각의 단체 근사의 합성으로 얻는다. 둘째 함수의 단체 근사가 가운데 복합체의 세분 위에 있으므로, 첫째 함수는 그 세분의 실현으로 옮긴 다음에 근사한다. 그런 단체 근사들이 늘 있다는 것과, 옮긴 함수의 단체 근사에 마지막 꼭짓점 사상을 합성하면 처음 함수의 단체 근사가 된다는 것을 보인다.
requires: [subset, function, function-composition, image-and-preimage, inverse-function, continuous-map, composition-of-continuous-maps, homeomorphism, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, geometric-realization, realization-of-a-simplicial-map, barycentric-subdivision-examples, realization-of-barycentric-subdivision, iterated-barycentric-subdivision, open-star-of-a-vertex, last-vertex-map, simplicial-approximation, simplicial-approximation-theorem]
sources:
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, Simplicial approximations and compositions 소제목, p. 20 (ivanov.txt:911–914); 6. Homology groups and their topological invariance 절, The topological invariance theorem for homology groups 의 증명, p. 27–28 (ivanov.txt:1213–1256); 마지막 Theorem 의 증명, p. 29 (ivanov.txt:1331–1333)"
    checked: original
    note: "출처는 세 복합체 S, P, Q 에서 φ 와 ψ 가 f 와 g 의 단체 근사이면 ψ ∘ φ 가 g ∘ f 의 단체 근사라는 것을 'obviously' 라는 말과 함께 적는다. 이것은 (1)의 M = N = 0 인 경우이다. (1)은 가운데 복합체를 M 번 세분한 경우를 적은 것이고, 그래서 첫째 함수를 세분의 실현으로 옮기는 (β_L^M)⁻¹ 이 들어간다. p. 29 는 항등함수의 단체 근사 λ 를 앞에 합성한다. (2)는 뒤에 합성하는 것이다. p. 27–28 은 (1)처럼 가운데 복합체를 세분한 경우를 쓴다. 역함수 g 의 단체 근사 ϑ 를 S 의 세분 S′ 으로 가게 잡고, φ : S′ → Q 와의 합성 φ ∘ ϑ 가 f ∘ g 의 단체 근사라고 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이다. $\operatorname{Sd}^N K$와 위상동형사상 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, $\ell_L^M$은 [[last-vertex-map|마지막 꼭짓점 사상]]의 것, $N$번 세분한 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이다. $J$, $K$, $L$은 단체 복합체이고 $M$, $N$은 $0$ 이상인 정수이며, $\varphi : X_K \to X_L$과 $\psi : X_L \to X_J$는 [[continuous-map|연속함수]]이다. $\beta_L^M$이 위상동형사상이므로 다음 함수도 연속이다.
$$
\begin{aligned}
\varphi_M &= (\beta_L^M)^{-1} \circ \varphi : \\
&\qquad X_K \to X_{\operatorname{Sd}^M L}
\end{aligned}
$$
기호 $\varphi_M$은 이 항목에서만 쓴다.

1. (합성) $h : V(\operatorname{Sd}^M L) \to V(J)$가 $\psi$의 $M$번 세분한 단체 근사이고 $g : V(\operatorname{Sd}^N K) \to V(\operatorname{Sd}^M L)$이 $\varphi_M$의 $N$번 세분한 단체 근사이면, $h \circ g$는 $\psi \circ \varphi : X_K \to X_J$의 $N$번 세분한 단체 근사이다.
2. (처음 함수로 돌아오기) $g$가 $\varphi_M$의 $N$번 세분한 단체 근사이면 $\ell_L^M \circ g : V(\operatorname{Sd}^N K) \to V(L)$은 $\varphi$의 $N$번 세분한 단체 근사이다.
3. (늘 있다)
   - (i) $\psi$가 $M$번 세분한 단체 근사를 갖는 정수 $M \ge 0$이 있다.
   - (ii) 모든 정수 $M \ge 0$에 대하여 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 정수 $N$에서 $\varphi_M$은 $N$번 세분한 단체 근사를 갖는다.

   따라서 (1)의 가정을 만족하는 $M$, $N$, $g$, $h$가 늘 있다.
:::

:::english
Let $J$, $K$, $L$ be simplicial complexes, $M$, $N$ integers $\ge 0$, and $\varphi : X_K \to X_L$, $\psi : X_L \to X_J$ continuous maps. Since $\beta_L^M$ is a homeomorphism, the function
$$
\begin{aligned}
\varphi_M &= (\beta_L^M)^{-1} \circ \varphi : \\
&\qquad X_K \to X_{\operatorname{Sd}^M L}
\end{aligned}
$$
is also continuous. The symbol $\varphi_M$ is used only in this entry.

1. (Composition) If $h : V(\operatorname{Sd}^M L) \to V(J)$ is a simplicial approximation of $\psi$ after $M$ subdivisions and $g : V(\operatorname{Sd}^N K) \to V(\operatorname{Sd}^M L)$ is a simplicial approximation of $\varphi_M$ after $N$ subdivisions, then $h \circ g$ is a simplicial approximation of $\psi \circ \varphi : X_K \to X_J$ after $N$ subdivisions.
2. (Back to the original map) If $g$ is a simplicial approximation of $\varphi_M$ after $N$ subdivisions, then $\ell_L^M \circ g : V(\operatorname{Sd}^N K) \to V(L)$ is a simplicial approximation of $\varphi$ after $N$ subdivisions.
3. (Existence) (i) There is an integer $M \ge 0$ such that $\psi$ has a simplicial approximation after $M$ subdivisions. (ii) For every integer $M \ge 0$ there is an integer $N_0 \ge 0$ such that $\varphi_M$ has a simplicial approximation after $N$ subdivisions for every integer $N \ge N_0$. Hence there always are $M$, $N$, $g$, $h$ satisfying the hypotheses of (1).
:::

## 직관

$w$의 둘레가 $\varphi$로 $g(w)$의 둘레로 가고, $g(w)$의 둘레가 $\psi$로 $h(g(w))$의 둘레로 가면, $w$의 둘레는 $\psi \circ \varphi$로 $h(g(w))$의 둘레로 갑니다. 단체 근사를 열린 별의 포함으로 정의해 두었기 때문에 합성은 포함을 이어 붙이는 일이 됩니다.

조심할 것은 가운데 복합체입니다. $\psi$를 근사하려고 $L$을 $M$번 세분했다면 $h$는 $\operatorname{Sd}^M L$의 꼭짓점에서만 값을 갖습니다. 그래서 $\varphi$를 $L$이 아니라 $\operatorname{Sd}^M L$의 꼭짓점으로 근사해야 합니다. 먼저 $\psi$에 맞춰 $L$을 세분하고, 그 세분에 맞춰 $K$를 세분하는 순서입니다.

## 증명

:::idea
$\varphi_M$의 단체 근사라는 조건에 $\beta_L^M$을 합성하면, $\varphi$가 옮긴 열린 별이 $\operatorname{Sd}^M L$의 열린 별을 옮긴 것 안에 든다는 포함이 된다. 여기에 $\psi$를 써서 (1)을 얻는다. (2)는 (1)에서 $\psi$가 항등함수인 경우이고, (3)은 [[simplicial-approximation-theorem|단체 근사 정리]]를 두 번 쓰는 것이다.
:::

:::hint
$g$가 $\varphi_M$의 단체 근사라는 포함의 양변에 $\beta_L^M$을 쓰면 무엇이 됩니까?
:::

:::proof
$\varphi_M$이 연속인 것은 $\beta_L^M$이 위상동형사상이라는 것([[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (2)의 (iii)), [[homeomorphism|위상동형사상]]의 정의, [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)에서 따른다. 이것은 $L = \emptyset$이어도 된다.

**(1)의 증명.** $w \in V(\operatorname{Sd}^N K)$라 하고 $S = \beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$로 쓴다. $g$가 $\varphi_M$의 단체 근사이므로
$$
(\beta_L^M)^{-1}(\varphi(S)) \subseteq \operatorname{st}_{\operatorname{Sd}^M L}(g(w))
$$
이다. 양변의 $\beta_L^M$에 의한 상을 잡으면
$$
\varphi(S) \subseteq \beta_L^M\bigl(\operatorname{st}_{\operatorname{Sd}^M L}(g(w))\bigr)
$$
이다. 여기에 $\psi$를 쓰고, $h$가 $\psi$의 단체 근사라는 조건을 꼭짓점 $g(w)$에 쓰면
$$
\begin{aligned}
&\psi(\varphi(S)) \\
&\quad \subseteq \psi\bigl(\beta_L^M(\operatorname{st}_{\operatorname{Sd}^M L}(g(w)))\bigr) \\
&\quad \subseteq \operatorname{st}_J(h(g(w)))
\end{aligned}
$$
이다. $\psi \circ \varphi$는 연속이고 $w$가 임의였으므로 $h \circ g$는 $\psi \circ \varphi$의 $N$번 세분한 단체 근사이다. $K = \emptyset$이면 $w$가 없고 $h \circ g$는 빈 함수이다.

**(2)의 증명.** (1)에서 $J = L$로, $\psi$를 $X_L$의 항등함수로 둔다. [[simplicial-approximation|단체 근사]]의 (4)에 의해 $\ell_L^M$은 $X_L$의 항등함수의 $M$번 세분한 단체 근사이므로 $h = \ell_L^M$으로 쓸 수 있다.

**(3)의 증명.** (i)은 [[simplicial-approximation-theorem|단체 근사 정리]]의 (2)를 $\psi$에 쓴 것이다. (ii)는 같은 정리를 복합체 $K$, $\operatorname{Sd}^M L$과 연속함수 $\varphi_M$에 쓴 것이다. (i)의 $M$과 $h$를 잡고, 그 $M$에 (ii)를 써서 $N = N_0$과 $g$를 잡으면 (1)의 가정이 성립한다.
:::

## 예시와 반례

:::example[두 바퀴 도는 함수를 두 번 합성하기]
$K$를 $\{0, 1, 2\}$ 위의 [[simplicial-complex-examples|단체의 둘레]]라 합시다. $\operatorname{Sd} K$는 꼭짓점이 $1, 5, 4, 20, 16, 17$의 차례로 이어진 육각형입니다([[barycentric-subdivision-examples|무게중심 세분의 예]]의 (2)의 (ii)). 이 차례로 값이 $0, 1, 2, 0, 1, 2$인 함수 $h$는 이웃한 두 꼭짓점을 서로 다른 두 꼭짓점으로 보내므로 $\operatorname{Sd} K$에서 $K$로의 단체 사상입니다. $\varphi = X_h \circ \beta_K^{-1}$은 $X_K$에서 $X_K$로의 연속함수이고, $K$를 한 바퀴 돌 때 값이 두 바퀴를 돕니다. [[simplicial-approximation|단체 근사]]의 (3)에 의해 $h$는 $\varphi$의 $1$번 세분한 단체 근사입니다.

$\varphi \circ \varphi$의 단체 근사를 (1)로 만들어 봅시다. $M = 1$이므로 $\beta_K^{-1} \circ \varphi$의 단체 근사가 필요합니다. 무게중심 세분의 예의 (4)의 (i)의 단체 사상 $\operatorname{Sd} h : \operatorname{Sd}^2 K \to \operatorname{Sd} K$를 쓰면 됩니다. $h$는 $\operatorname{Sd} K$의 어느 단체에서도 퇴화하지 않으므로 같은 항목의 (4)의 (iii)에 의해 $X_h \circ \beta_{\operatorname{Sd} K} = \beta_K \circ X_{\operatorname{Sd} h}$이고, 따라서
$$
\begin{aligned}
&\beta_K^{-1} \circ \varphi \circ \beta_K^2 \\
&\quad = \beta_K^{-1} \circ X_h \circ \beta_{\operatorname{Sd} K} \\
&\quad = X_{\operatorname{Sd} h}
\end{aligned}
$$
입니다. 단체 근사의 (3)에 의해 $\operatorname{Sd} h$는 $\beta_K^{-1} \circ \varphi$의 $2$번 세분한 단체 근사이고, (1)에 의해 $h \circ \operatorname{Sd} h$는 $\varphi \circ \varphi$의 $2$번 세분한 단체 근사입니다. $\operatorname{Sd}^2 K$는 십이각형이고, 차례로 돌면 $h \circ \operatorname{Sd} h$의 값은 $0, 1, 2$를 네 번 되풀이합니다. 값이 네 바퀴를 도는 것입니다.
:::

:::counterexample[가운데 복합체의 세분을 빠뜨리면]
$J = K = L$을 $\{0, 1\}$ 위의 꽉 찬 단체, $\varphi$와 $\psi$를 모두 $X_K$의 항등함수라 합시다. $h = \ell_L$은 $\psi$의 $1$번 세분한 단체 근사이고, $V(K)$의 항등함수 $g$는 $\varphi$의 $0$번 세분한 단체 근사입니다. 하지만 $h$의 정의역은 $V(\operatorname{Sd} L) = \{1, 4, 5\}$이고 $g(0) = 0$은 여기에 들지 않으므로 $h \circ g$는 정해지지 않습니다. $g$는 $\varphi$가 아니라 $\beta_L^{-1} \circ \varphi : X_K \to X_{\operatorname{Sd} L}$의 단체 근사여야 합니다. $\beta_L^{-1} \circ \varphi$에는 $0$번 세분한 단체 근사가 없습니다. 변의 양 끝점은 $\operatorname{Sd} L$의 꼭짓점 $1$, $4$의 점으로 가는데 $\{1, 4\}$는 $\operatorname{Sd} L$의 단체가 아니기 때문입니다. $1$번 세분하면 $V(\operatorname{Sd} L)$의 항등함수가 단체 근사이고, $h$를 합성하면 $\ell_L$이 됩니다.
:::

## 확인 질문

:::check[세분하지 않아도 될 때]
$g : V(K) \to V(L)$과 $h : V(L) \to V(J)$가 각각 $\varphi$와 $\psi$의 $0$번 세분한 단체 근사이면 $h \circ g$는 무엇의 단체 근사입니까?

---

$\psi \circ \varphi$의 $0$번 세분한 단체 근사입니다. $M = 0$이면 $\beta_L^0$이 항등함수이므로 $\varphi_0 = \varphi$이고, (1)에서 $M = N = 0$으로 두면 됩니다.
:::

:::check[횟수의 합이 아닌 까닭]
$h$는 $\psi$를 $M$번 세분해서 얻었고 $g$는 $\varphi_M$을 $N$번 세분해서 얻었습니다. $h \circ g$가 $M + N$번이 아니라 $N$번 세분한 단체 근사인 까닭은 무엇입니까?

---

세분의 횟수는 정의역 $K$를 세분한 횟수입니다. $M$은 가운데 복합체 $L$을 세분한 횟수이고 $K$와는 상관이 없습니다. 다만 $M$이 크면 $\operatorname{Sd}^M L$의 열린 별이 작아지므로, 그 안에 들어가게 하려고 $K$를 더 많이 세분해야 할 수 있습니다. (3)의 (ii)의 $N_0$이 $M$마다 따로 정해지는 까닭입니다.
:::
