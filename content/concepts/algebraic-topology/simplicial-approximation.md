---
title: 단체 근사
title_en: Simplicial Approximation
aliases: [단체 근사 사상, N번 세분한 단체 근사, simplicial approximation, simplicial approximation to a continuous map]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 두 단체 복합체의 실현 사이의 연속함수에 대하여, 정의역의 복합체를 N 번 무게중심 세분한 꼭짓점마다 그 열린 별이 값인 꼭짓점의 열린 별 안으로 가는 꼭짓점의 함수를 단체 근사라 한다. 단체 근사가 단체 사상이라는 것과 운반 단체로 쓰는 판정을 보이고, 단체 사상의 실현, 항등함수, 상수함수의 단체 근사와 세분을 더 했을 때의 단체 근사를 구한다.
requires: [subset, function, function-composition, inverse-function, image-and-preimage, continuous-map, composition-of-continuous-maps, homeomorphism, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, geometric-realization, realization-of-a-simplicial-map, barycentric-subdivision-examples, realization-of-barycentric-subdivision, iterated-barycentric-subdivision, open-star-of-a-vertex, last-vertex-map]
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Definition 4.1, Proposition 4.2 와 그 앞의 문장, Theorem 4.4, p.6; Theorem 4.5, Theorem 4.7 과 그 증명, p.7"
    checked: original
    note: "출처의 Definition 4.1 은 단체 사상 f 가 φ 의 단체 근사라는 것을 φ(x) 가 단체 σ 의 열린 단체에 들면 |f|(x) 가 |σ| 에 든다는 것으로 정한다. 이것은 (2)의 (다)를 N = 0 에서 쓴 것이다. 열린 별로 적은 조건과 같다는 것이 Theorem 4.4 이고, 출처는 증명을 다른 책으로 미룬다. 이 항목은 열린 별의 조건을 정의로 하고 N 번 세분한 복합체를 정의에 넣었다. 출처는 세분에 관한 진술(Theorem 4.5)에서 |X′| ≅ |X| 를 φ 앞에 합성한 함수의 단체 근사를 말하고, 여기서는 그 위상동형사상 β_K^N 과 횟수 N 을 정의에 적는다. Proposition 4.2 는 φ 가 부분 복합체 위에서 단체 사상의 실현이면 f 도 그 위에서 그 단체 사상이라고 한다. (3)의 유일성은 부분 복합체가 전체인 경우이다. 그 앞의 문장은 φ 가 꼭짓점을 꼭짓점으로 보내면 f 도 같은 꼭짓점으로 보낸다고 적고, 확인 질문 '꼭짓점이 꼭짓점으로 갈 때' 가 이것이다. Theorem 4.7 은 아무 세분에서 위상동형사상의 단체 근사가 있다는 것이고, (4)는 무게중심 세분에서 그 하나를 식으로 적은 것이다. 그 증명은 세분의 꼭짓점 v′ 마다 v′ 이 안쪽에 놓인 단체의 꼭짓점 하나를 아무렇게나 골라도('any function') 단체 근사가 된다는 것이고, 예시 '변의 항등함수의 단체 근사' 에서 가운데 꼭짓점의 값을 두 가지로 정할 수 있는 것이 그 예이다."
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, Simplicial approximations 소제목, p. 19 (ivanov.txt:859–866); 같은 절의 Corollary, p. 19 (ivanov.txt:849–857); The simplicial approximation theorem 의 증명, p. 20 (ivanov.txt:904–909); 같은 절의 Lemma 와 Remark, p. 21 (ivanov.txt:917–929); 6. Homology groups and their topological invariance 절, 마지막 Lemma 와 그 뒤 Theorem 의 증명, p. 29 (ivanov.txt:1302–1337)"
    checked: original
    note: "출처는 꼭짓점마다 f(st(v, S)) ⊂ st(φ(v), Q) 인 단체 사상 φ 를 f 의 단체 근사라 한다. 이 항목의 정의는 이 조건을 꼭짓점의 함수에 쓴 것이고, 단체 사상이라는 것은 (1)로 증명한다. (1)의 증명은 단체 근사 정리의 증명의 뒷부분처럼 열린 별의 교집합(Corollary)을 쓰되, 교집합의 점으로 무게중심을 잡는다. 6절의 Lemma 는 (4)에 해당하고, 그 뒤 Theorem 의 증명은 항등함수의 단체 근사 λ 를 앞에 합성한 φ ∘ λ 가 다시 f 의 단체 근사라는 것을 쓴다. (5)가 이것이다. 5절의 p. 21 Lemma 는 세분의 항등함수의 단체 근사가 모두 꼭짓점을 그 운반 단체의 꼭짓점으로 보낸다는 것이고, Remark 는 거꾸로도 참이라고 적는다. 예시 '변의 항등함수의 단체 근사' 는 변에서 이런 단체 사상을 모두 찾는 것과 같다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Definition 4.1.24 와 그 뒤의 문장, p. 64 (postol.txt:3268–3271)"
    checked: original
    note: "출처의 정의도 꼭짓점마다 h(St(v)) ⊂ St(f(v)) 인 단체 사상이다. 이어서 점 x 의 두 상 f(x) 와 h(x) 를 함께 품는 L 의 단체가 있다고 적는다. (2)의 (다)가 이 단체를 h(x) 의 운반 단체로 밝힌 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 단체 사상은 [[simplicial-map|단체 사상]]의 것이며, 함수에 의한 집합의 상은 [[image-and-preimage|상과 역상]]의 것이다. 실현 $X_K$, 점 $e_{K,v}$, 운반 단체 $\operatorname{car}_K(x)$, $\operatorname{conv}_K \sigma$는 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 단체 사상의 실현 $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것이다. 거듭한 세분 $\operatorname{Sd}^N K$와 위상동형사상 $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, 열린 별 $\operatorname{st}_K(v)$는 [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 것, 거듭한 마지막 꼭짓점 사상 $\ell_K^N$은 [[last-vertex-map|마지막 꼭짓점 사상]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 아래에서 $K$, $L$은 단체 복합체이고 $M$, $N$은 $0$ 이상인 정수이며, $\varphi : X_K \to X_L$은 연속함수이다.

**단체 근사.** 함수 $g : V(\operatorname{Sd}^N K) \to V(L)$이 모든 $w \in V(\operatorname{Sd}^N K)$에서
$$
\begin{aligned}
&\varphi\bigl(\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))\bigr) \\
&\quad \subseteq \operatorname{st}_L(g(w))
\end{aligned}
$$
를 만족하면 $g$를 $\varphi : X_K \to X_L$의 **$N$번 세분한 단체 근사**(simplicial approximation)라 한다. $N$을 밝히지 않고 단체 근사라 하면 어떤 $N$에 대한 것이라는 뜻이다. $K = \emptyset$이면 $\operatorname{Sd}^N K = \emptyset$이고 빈 함수가 단체 근사이다.

다음이 성립한다.

1. (단체 사상) $g$가 $\varphi$의 $N$번 세분한 단체 근사이면 $g$는 $\operatorname{Sd}^N K$에서 $L$로의 단체 사상이다.
2. (판정) 함수 $g : V(\operatorname{Sd}^N K) \to V(L)$에 대하여 다음 셋은 서로 같은 말이다.
   - (가) $g$는 $\varphi$의 $N$번 세분한 단체 근사이다.
   - (나) 모든 $y \in X_{\operatorname{Sd}^N K}$에서
     $$
     \begin{aligned}
     &g\bigl(\operatorname{car}_{\operatorname{Sd}^N K}(y)\bigr) \\
     &\quad \subseteq \operatorname{car}_L\bigl(\varphi(\beta_K^N(y))\bigr)
     \end{aligned}
     $$
     이다.
   - (다) $g$는 $\operatorname{Sd}^N K$에서 $L$로의 단체 사상이고, 모든 $y \in X_{\operatorname{Sd}^N K}$에서 $\tau = \operatorname{car}_L(\varphi(\beta_K^N(y)))$라 할 때 $X_g(y) \in \operatorname{conv}_L \tau$이다.
3. (단체 사상의 실현) $f : \operatorname{Sd}^N K \to L$이 단체 사상이면 $X_f \circ (\beta_K^N)^{-1} : X_K \to X_L$은 연속이고, 그 $N$번 세분한 단체 근사는 $f$ 하나뿐이다. 특히 $f : K \to L$이 단체 사상이면 $X_f$의 $0$번 세분한 단체 근사는 $f$ 하나뿐이다.
4. (항등함수) $\ell_K^N$은 $X_K$의 항등함수의 $N$번 세분한 단체 근사이다.
5. (더 세분하기) $g$가 $\varphi$의 $N$번 세분한 단체 근사이면 $g \circ \ell_{\operatorname{Sd}^N K}^M$은 $\varphi$의 $M + N$번 세분한 단체 근사이다.
6. (상수함수) $K \ne \emptyset$이고 $x_0 \in X_L$이며 $\varphi$의 모든 값이 $x_0$이라 하자. 함수 $g : V(\operatorname{Sd}^N K) \to V(L)$이 $\varphi$의 $N$번 세분한 단체 근사인 것은 정확히 $g$의 모든 값이 $\operatorname{car}_L(x_0)$에 들 때이다. 특히 $v \in \operatorname{car}_L(x_0)$이면 모든 값이 $v$인 함수는 단체 근사이다.
7. (세분을 정의역에 넘기기) 함수 $g : V(\operatorname{Sd}^{M+N} K) \to V(L)$이 $\varphi$의 $M + N$번 세분한 단체 근사인 것은 정확히 $g$가 $\varphi \circ \beta_K^N : X_{\operatorname{Sd}^N K} \to X_L$의 $M$번 세분한 단체 근사일 때이다. 특히 $\varphi$의 $N$번 세분한 단체 근사와 $\varphi \circ \beta_K^N$의 $0$번 세분한 단체 근사는 같은 것이다.
:::

:::english
Let $K$, $L$ be simplicial complexes, $M$, $N$ integers $\ge 0$, and $\varphi : X_K \to X_L$ a continuous map between the realizations. $\operatorname{Sd}^N K$ is the $N$-fold barycentric subdivision, $\beta_K^N : X_{\operatorname{Sd}^N K} \to X_K$ the associated homeomorphism, $\operatorname{st}$ denotes open stars, $\operatorname{car}$ carrier simplices, $X_f$ the realization of a simplicial map $f$, and $\ell_K^N$ the iterated last vertex map.

**Simplicial approximation.** A function $g : V(\operatorname{Sd}^N K) \to V(L)$ such that
$$
\begin{aligned}
&\varphi\bigl(\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))\bigr) \\
&\quad \subseteq \operatorname{st}_L(g(w))
\end{aligned}
$$
for every $w \in V(\operatorname{Sd}^N K)$ is called a **simplicial approximation** of $\varphi : X_K \to X_L$ **after $N$ subdivisions**. If $N$ is not mentioned, some $N$ is meant. If $K = \emptyset$, then $\operatorname{Sd}^N K = \emptyset$ and the empty function is a simplicial approximation.

The following hold.

1. (Simplicial map) If $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions, then $g$ is a simplicial map from $\operatorname{Sd}^N K$ to $L$.
2. (Criterion) For a function $g : V(\operatorname{Sd}^N K) \to V(L)$ the following three are equivalent. (a) $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions. (b) $g(\operatorname{car}_{\operatorname{Sd}^N K}(y)) \subseteq \operatorname{car}_L(\varphi(\beta_K^N(y)))$ for every $y \in X_{\operatorname{Sd}^N K}$. (c) $g$ is a simplicial map from $\operatorname{Sd}^N K$ to $L$, and for every $y \in X_{\operatorname{Sd}^N K}$, writing $\tau = \operatorname{car}_L(\varphi(\beta_K^N(y)))$, we have $X_g(y) \in \operatorname{conv}_L \tau$.
3. (Realizations of simplicial maps) If $f : \operatorname{Sd}^N K \to L$ is a simplicial map, then $X_f \circ (\beta_K^N)^{-1} : X_K \to X_L$ is continuous and $f$ is its only simplicial approximation after $N$ subdivisions. In particular, if $f : K \to L$ is a simplicial map, then $f$ is the only simplicial approximation of $X_f$ after $0$ subdivisions.
4. (Identity) $\ell_K^N$ is a simplicial approximation of the identity function of $X_K$ after $N$ subdivisions.
5. (Subdividing further) If $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions, then $g \circ \ell_{\operatorname{Sd}^N K}^M$ is a simplicial approximation of $\varphi$ after $M + N$ subdivisions.
6. (Constant functions) Let $K \ne \emptyset$, $x_0 \in X_L$, and suppose every value of $\varphi$ is $x_0$. A function $g : V(\operatorname{Sd}^N K) \to V(L)$ is a simplicial approximation of $\varphi$ after $N$ subdivisions exactly when all values of $g$ lie in $\operatorname{car}_L(x_0)$. In particular, if $v \in \operatorname{car}_L(x_0)$, the function with constant value $v$ is a simplicial approximation.
7. (Moving subdivisions to the domain) A function $g : V(\operatorname{Sd}^{M+N} K) \to V(L)$ is a simplicial approximation of $\varphi$ after $M + N$ subdivisions exactly when it is a simplicial approximation of $\varphi \circ \beta_K^N : X_{\operatorname{Sd}^N K} \to X_L$ after $M$ subdivisions. In particular, the simplicial approximations of $\varphi$ after $N$ subdivisions are the same as those of $\varphi \circ \beta_K^N$ after $0$ subdivisions.
:::

## 직관

연속함수 $\varphi$는 꼭짓점을 꼭짓점으로 보내지 않아도 되고 단체 하나를 여러 단체에 걸쳐 구부려 놓을 수도 있습니다. 단체 사상은 꼭짓점의 값만으로 정해지는 훨씬 단순한 함수입니다. 단체 근사는 $\varphi$와 가까운 단체 사상인데, "가깝다"를 거리로 재지 않고 열린 별로 말합니다. 꼭짓점 $w$ 둘레의 점들이 $\varphi$로 모두 꼭짓점 $v$ 둘레로 가면, $w$를 $v$로 보내는 것이 무리가 없다는 것입니다.

(2)의 (나)는 같은 말을 점마다 적은 것입니다. $\varphi$의 값이 놓인 $L$의 가장 작은 단체를 $\tau$라 하면, 단체 근사의 값도 그 단체를 벗어나지 않습니다. 그래서 두 값은 한 단체 $\operatorname{conv}_L \tau$ 안에 함께 있습니다.

$K$를 그대로 두면 열린 별이 너무 커서 이런 $g$가 없을 수 있습니다. 그래서 정의에 세분의 횟수 $N$이 들어갑니다. 충분히 세분하면 열린 별을 원하는 만큼 작게 만들 수 있습니다. (5)는 한 번 단체 근사를 찾으면 그보다 더 세분한 뒤에도 단체 근사를 식으로 만들 수 있다는 것입니다.

## 증명

:::idea
$y$가 $w$의 열린 별에 든다는 것은 $w$가 $y$의 운반 단체의 원소라는 뜻이다. 정의의 포함을 이 말로 옮기면 (2)의 (나)가 된다. (1)은 단체의 무게중심에 (나)를 쓰면 되고, 나머지는 (나)나 정의에 앞 항목의 포함을 넣은 것이다.
:::

:::hint
$s \in \operatorname{Sd}^N K$일 때, $s$의 모든 꼭짓점의 열린 별에 함께 드는 점이 있습니까?
:::

:::hint
(3)의 유일성에서는 운반 단체가 $\{w\}$인 점에 (2)의 (나)를 쓰십시오.
:::

:::proof
$J = \operatorname{Sd}^N K$로 쓴다. $K = \emptyset$이면 $J = \emptyset$이고 $V(J)$와 $X_J$는 공집합이므로, (가)와 (나)는 빈 함수에서 성립하고 빈 함수는 단체 사상이다([[simplicial-map|단체 사상]]의 (7)). 그래서 (1)과 (2)가 성립한다. (3), (4), (5), (7)에 나오는 함수도 모두 빈 함수이다. 아래에서는 $K \ne \emptyset$이라 한다. $X_K$는 공집합이 아니므로 $X_L$도 공집합이 아니고 $L \ne \emptyset$이다.

**(1)과 (2)의 증명.** 열린 별의 정의에 의해, $y \in X_J$와 $w \in V(J)$에서 $y \in \operatorname{st}_J(w)$인 것은 정확히 $w \in \operatorname{car}_J(y)$일 때이고, $v \in V(L)$에서 $\varphi(\beta_K^N(y)) \in \operatorname{st}_L(v)$인 것은 정확히 $v \in \operatorname{car}_L(\varphi(\beta_K^N(y)))$일 때이다.

(가)는 "모든 $w \in V(J)$와 모든 $y \in \operatorname{st}_J(w)$에서 $\varphi(\beta_K^N(y)) \in \operatorname{st}_L(g(w))$이다"라는 말이다. 앞의 두 문장으로 옮기면 "모든 $y \in X_J$와 모든 $w \in \operatorname{car}_J(y)$에서 $g(w) \in \operatorname{car}_L(\varphi(\beta_K^N(y)))$이다"가 되고, 이것이 (나)이다. 따라서 (가)와 (나)는 같은 말이다.

(나)를 가정하고 $s \in J$라 하자. [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (3)의 (iii)에 의해 운반 단체가 $s$인 점 $b = \sum_{w \in s} |s|^{-1} e_{J,w} \in X_J$가 있다. (나)에 의해 $g(s) \subseteq \operatorname{car}_L(\varphi(\beta_K^N(b)))$이고, 오른쪽은 [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $L$의 단체이다. $g(s)$는 단체의 공집합이 아닌 부분집합이므로 $L$의 단체이다. 곧 $g$는 단체 사상이다. (가)와 (나)가 같은 말이므로 (1)이 증명되었다.

이제 $g : J \to L$이 단체 사상이라 하자. $y \in X_J$이고 $\tau = \operatorname{car}_L(\varphi(\beta_K^N(y)))$이면 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (2)의 (i)에 의해 $\operatorname{car}_L(X_g(y)) = g(\operatorname{car}_J(y))$이고, 기하적 실현의 (2)의 (ii)에 의해 $X_g(y) \in \operatorname{conv}_L \tau$인 것은 정확히 $\operatorname{car}_L(X_g(y)) \subseteq \tau$일 때이다. 따라서 이 $y$에서 (나)의 포함과 (다)의 조건은 같은 말이다. (나)이면 $g$는 단체 사상이므로 (다)가 따르고, (다)이면 $g$가 단체 사상이라는 가정이 들어 있으므로 (나)가 따른다.

**(3)의 증명.** $X_f$는 단체 사상의 실현의 (3)에 의해 연속이고 $\beta_K^N$은 위상동형사상이므로([[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (2)의 (iii)) $\varphi = X_f \circ (\beta_K^N)^{-1}$은 연속이다([[homeomorphism|위상동형사상]]의 정의와 [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)). $\varphi \circ \beta_K^N = X_f$이므로 모든 $y \in X_J$에서
$$
\operatorname{car}_L(\varphi(\beta_K^N(y))) = f(\operatorname{car}_J(y))
$$
이다. 따라서 $f$는 (나)를 만족한다. $g$도 (나)를 만족한다고 하고 $w \in V(J)$라 하자. $y = e_{J,w}$의 운반 단체는 $\{w\}$이므로 $\{g(w)\} \subseteq f(\{w\}) = \{f(w)\}$, 곧 $g(w) = f(w)$이다. 뒤의 말은 $\beta_K^0$이 $X_K$의 항등함수라는 것(거듭한 무게중심 세분의 (2)의 (i))에서 따른다.

**(4)의 증명.** [[last-vertex-map|마지막 꼭짓점 사상]]의 (4)의 (iii)이 모든 $w \in V(J)$에서 $\beta_K^N(\operatorname{st}_J(w)) \subseteq \operatorname{st}_K(\ell_K^N(w))$라고 한다. 항등함수는 연속이고([[continuous-map|위상공간 사이의 연속함수]]의 (1)), 이것은 정의에서 $L = K$, $\varphi$를 항등함수로 둔 것이다.

**(5)의 증명.** $\operatorname{Sd}^M J = \operatorname{Sd}^{M+N} K$이고(거듭한 무게중심 세분의 (1)의 (i)) $\beta_K^{M+N} = \beta_K^N \circ \beta_J^M$이다(같은 항목의 (2)의 (ii)). $u \in V(\operatorname{Sd}^M J)$이고 $w = \ell_J^M(u)$라 하자. 마지막 꼭짓점 사상의 (4)의 (iii)을 $J$에 써서
$$
\begin{aligned}
&\varphi\bigl(\beta_K^{M+N}(\operatorname{st}_{\operatorname{Sd}^M J}(u))\bigr) \\
&\quad = \varphi\bigl(\beta_K^N(\beta_J^M(\operatorname{st}_{\operatorname{Sd}^M J}(u)))\bigr) \\
&\quad \subseteq \varphi\bigl(\beta_K^N(\operatorname{st}_J(w))\bigr) \\
&\quad \subseteq \operatorname{st}_L(g(w))
\end{aligned}
$$
를 얻는다. $g(w) = (g \circ \ell_J^M)(u)$이다.

**(6)의 증명.** $w \in V(J)$이면 꼭짓점의 열린 별의 (1)의 (ii)에 의해 $e_{J,w} \in \operatorname{st}_J(w)$이므로 $\operatorname{st}_J(w)$는 공집합이 아니고, $\varphi(\beta_K^N(\operatorname{st}_J(w))) = \{x_0\}$이다. 이것이 $\operatorname{st}_L(g(w))$에 포함되는 것은 정확히 $g(w) \in \operatorname{car}_L(x_0)$일 때이다.

**(7)의 증명.** $\varphi \circ \beta_K^N$은 두 연속함수의 합성이라 연속이다. $\operatorname{Sd}^M J = \operatorname{Sd}^{M+N} K$이고, 이 복합체의 꼭짓점 $u$의 열린 별을 $S$라 하면 (5)의 증명에서 쓴 합성 법칙에 의해 $\varphi(\beta_K^{M+N}(S)) = (\varphi \circ \beta_K^N)(\beta_J^M(S))$이다. 따라서 두 단체 근사의 조건은 $u$마다 같은 포함이다. 뒤의 말은 $M = 0$인 경우이다.
:::

## 예시와 반례

:::example[변의 항등함수의 단체 근사]
$K$를 $\{0, 1\}$ 위의 [[simplicial-complex-examples|꽉 찬 단체]]라 하고 $X_K$의 항등함수를 봅시다. (3)에 의해 $0$번 세분한 단체 근사는 $V(K)$의 항등함수 하나뿐입니다.

[[barycentric-subdivision-examples|무게중심 세분의 예]]의 (1)에 의해 $\operatorname{Sd} K$의 꼭짓점은 $1$, $4$, $5$이고, 이 셋의 점을 $\beta_K$로 옮기면 차례로 $e_{K,0}$, $e_{K,1}$, 변의 가운데 점입니다. $1$번 세분한 단체 근사 $g$를 (2)의 (나)로 찾아봅시다. 운반 단체가 $\{1\}$인 점은 $e_{K,0}$으로 가므로 $g(1) = 0$이고, 마찬가지로 $g(4) = 1$입니다. $5$를 운반 단체에 갖는 점은 모두 변의 안쪽으로 가고 그 운반 단체는 $\{0, 1\}$이므로, $g(5)$는 $0$이어도 되고 $1$이어도 됩니다. 단체 근사는 정확히 두 개이고, $g(5) = 1$인 것이 $\ell_K$입니다.
:::

:::counterexample[변의 항등함수와 한 꼭짓점으로 보내는 단체 사상]
위의 $K$에서 모든 값이 $0$인 함수 $g : V(K) \to V(K)$는 단체 사상입니다. 하지만 항등함수의 $0$번 세분한 단체 근사가 아닙니다. $e_{K,1}$은 꼭짓점 $1$의 열린 별에 들지만, 그 운반 단체 $\{1\}$은 $g(1) = 0$을 품지 않습니다. 단체 사상이라는 것만으로는 $\varphi$와 가깝다고 할 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점이 꼭짓점으로 갈 때]
$g$가 $\varphi$의 $N$번 세분한 단체 근사이고, $w \in V(\operatorname{Sd}^N K)$와 $v \in V(L)$에서 $\varphi(\beta_K^N(e_{\operatorname{Sd}^N K, w})) = e_{L,v}$라 합시다. $g(w)$는 무엇입니까?

---

$g(w) = v$입니다. $y = e_{\operatorname{Sd}^N K, w}$에 (2)의 (나)를 쓰면 $g(w)$는 $e_{L,v}$의 운반 단체 $\{v\}$의 원소입니다. 단체 근사를 고를 자유는 꼭짓점의 상이 $L$의 꼭짓점이 아닐 때에만 남습니다.
:::

:::check[꼭짓점의 점에서만 확인하기]
(2)의 (나)를 $y = e_{\operatorname{Sd}^N K, w}$ 꼴의 점에서만 확인해도 $g$가 단체 근사라고 할 수 있습니까?

---

할 수 없습니다. $K$를 $\{0, 1\}$ 위의 꽉 찬 단체, $L$을 $\{\{0, 1\}, \{1, 2\}\}$가 생성하는 단체 복합체라 하고, $h(1) = 0$, $h(5) = 1$, $h(4) = 2$인 단체 사상 $h : \operatorname{Sd} K \to L$로 $\varphi = X_h \circ \beta_K^{-1}$을 정합시다. $\varphi$는 $e_{K,0}$을 $e_{L,0}$으로, $e_{K,1}$을 $e_{L,2}$로 보냅니다. $g(0) = 0$, $g(1) = 2$인 함수 $g$는 두 꼭짓점의 점에서 $N = 0$인 (나)의 포함을 만족합니다. 그러나 $g(\{0, 1\}) = \{0, 2\}$는 $L$의 단체가 아니므로 (1)에 의해 $g$는 단체 근사가 아닙니다. (나)는 변의 안쪽 점에서도 확인해야 합니다.
:::
