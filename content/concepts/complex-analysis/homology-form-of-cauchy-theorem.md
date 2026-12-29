---
title: 감는 수로 쓴 코시 정리
title_en: Cauchy's Theorem in Terms of Winding Numbers
aliases: [코시 정리의 호몰로지 꼴, 일반 코시 정리, 일반 코시 적분 공식, 딕슨의 증명, 닫힌 경로열의 감는 수, homology form of Cauchy's theorem, general Cauchy theorem, Dixon's proof, winding number of a cycle]
kind: theorem
field: complex-analysis
msc: ["30E20", "30A05"]
level: undergrad
summary: 열린집합 U 안에 있는 유한 개의 닫힌 경로열이 U 밖의 모든 점 둘레에서 감는 수의 합이 0 이면, U 위의 정칙함수를 그 위에서 적분한 값은 0 이다. 또 상에 들지 않는 U 의 점 z 에서 감는 수에 f(z) 를 곱한 값은 코시 적분 공식의 적분과 같다. 유한 개의 닫힌 경로열의 감는 수도 이 항목에서 정한다.
requires: [set, function, finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, interval, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-exponential-function, addition-law-of-complex-exponential, complex-exponential-is-onto, derivative-of-complex-exponential, definition-of-pi, complex-finite-sum, complex-plane-as-metric-space, compact-subsets-of-complex-plane, open-set-in-metric-space, closed-set, topological-space, subspace-topology, continuous-map, continuity-criteria, subspace-and-continuity, pasting-lemma, product-topology, max-metric-and-product-topology, maps-into-a-product, continuity-of-complex-operations, connected-space, continuous-path, derivative-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, complex-derivative, complex-derivative-rules, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, primitive-and-path-integral, holomorphic-parameter-integral, holomorphic-derivatives-and-cauchy-estimates, liouville-theorem, riemann-removable-singularity-theorem, homotopy-invariance-of-path-integrals, winding-number, properties-of-winding-number, star-shaped-open-set, cauchy-theorem-for-star-shaped-sets, cauchy-theorem-on-annulus, winding-number-as-integral]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.2절 Homology versions of Cauchy, Definition 4.2.1 (p.96), Theorem 4.2.2 와 Exercise 4.2.1 (p.97), Theorem 4.2.2 의 증명 (pp.97–98), Theorem 4.2.3, Definition 4.2.4, Corollary 4.2.5 와 Exercise 4.2.2–4.2.4 (p.98), Exercise 4.2.5–4.2.6 (p.99); 3.2절, Theorem 3.2.13 (p.68); 4.1절, Exercise 4.1.8 (p.96)"
    checked: original
    note: "(3)은 Theorem 4.2.2(코시 적분 공식의 호몰로지 꼴), (4)는 Theorem 4.2.3(코시 정리의 호몰로지 꼴), (5)는 Corollary 4.2.5 이다. 증명의 뼈대(함수 g, 두 식으로 정한 정함수, 리우빌 정리)는 출처의 것이고, 출처의 각주는 이 증명을 'due to John Dixon' 이라 하고 1971년의 것이라고 적는다. 출처는 조각마다 C¹ 인 닫힌 경로에 정수 계수를 붙인 형식적 합(cycle)과 homologous to zero 라는 이름을 쓰는데, 이 항목은 닫힌 경로열의 유한 열을 쓰고 가정을 감는 수의 말로 그대로 적는다. 정수 계수는 같은 경로열을 되풀이하거나 뒤집은 경로열을 쓰는 것으로 나타난다. 출처의 경로는 도함수가 0 이 되지 않는데 이 항목의 C¹ 경로에는 그 조건이 없다. 확인 질문 '두 점을 뺀 평면에서 감는 수가 2 와 −1 인 경로열의 적분은 얼마인가?'는 출처 Exercise 4.2.6(p.99)이 두 특이점을 가진 함수의 적분을 k₁A + k₂B 로 쓰게 하는 것과 같은 발상이다. 반례 '구멍을 도는 단위원과 1/z'의 적분은 출처가 감는 수를 정할 때 쓰는 기본 적분이다. Theorem 4.2.3 의 증명은 U 의 점 z 를 하나 잡고 ζ 에서의 값이 (ζ − z)f(ζ) 인 함수에 적분 공식을 쓰는 것이고, 이 항목의 (4)의 증명도 그렇다. 예시 '원환의 두 원'의 두 원은 Exercise 4.1.8 의 순환과 같은 꼴이고, 예시 '별 모양 열린집합'의 결론은 출처 Theorem 3.2.13(별 모양 열린집합의 코시 정리)과 같다. 출처는 Definition 4.2.1 뒤의 문단에서 단위원이 ℂ 에서는 homologous to zero 이지만 0 을 뺀 평면에서는 아니라고 적으며, 반례 '구멍을 도는 단위원과 1/z'가 그 경우이다."
  - ref: isabelle-hol-plane-topology
    loc: "Cauchy_Integral_Formula.thy, 절 General, homology form of Cauchy's theorem (Cauchy_Integral_Formula.thy:2050–2052), theorem Cauchy_integral_formula_global (:2498–2503), theorem Cauchy_theorem_global (:2541–2557)"
    checked: original
    note: "(3)과 (4)를 닫힌 경로 하나에 대해 진술한다. 출처는 'Proof is based on Dixon's, as presented in Lang's \"Complex Analysis\" book (page 147).' 이라고 적는다. Cauchy_theorem_global 의 증명은 경로의 상이 콤팩트이고 U 는 열린집합이어서 둘이 같지 않으므로 상 밖의 점 z 를 잡고 (w − z)f(w) 에 적분 공식을 쓴다. 이 항목의 (4)의 증명도 같은 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이고, 복소수의 유한 합과 빈 합은 [[complex-finite-sum]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, 연결 부분집합은 [[connected-space|연결공간]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. C¹ 경로, 뒤집은 경로 $\gamma^-$, 경로열과 그 상, 닫힌 경로열은 [[path-in-the-complex-plane|경로]]의 것이고, 경로 적분과 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이다. 경로열을 이어 매긴 연속 경로는 [[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]의 것이다. 연속 경로의 감는 수 $W(\eta, a)$와 $[\alpha, \beta]$ 위의 함수를 $[0, 1]$ 위로 옮긴 연속 경로 $\hat\gamma$는 [[winding-number|감는 수]]의 것이다.

**닫힌 경로열의 감는 수.** $\Gamma$가 닫힌 경로열이고 $a$가 $\Gamma$의 상에 들지 않는 복소수라 하자. $\eta$가 $\Gamma$를 이어 매긴 연속 경로이면 $\eta(0) = \eta(1)$이고 $\eta$의 상은 $\Gamma$의 상이므로 $W(\eta, a)$가 정해진다. 아래 (1)의 (i)에 의해 이 정수는 $\eta$를 어떻게 잡아도 같다. 이 정수를 $\Gamma$의 $a$ 둘레의 **감는 수**라 하고 $W(\Gamma, a)$로 쓴다.

**닫힌 경로열의 유한 열.** $m$이 $0$ 이상인 정수이고 $\Gamma_1, \dots, \Gamma_m$이 닫힌 경로열일 때 $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$을 **닫힌 경로열의 유한 열**이라 한다. 각 $\Gamma_j$가 그 안에서 닫혀 있을 뿐이고, $\Gamma_j$의 끝점과 $\Gamma_{j+1}$의 시작점이 같기를 요구하지 않는다. $\boldsymbol{\Gamma}$의 **상**은 $m$개의 상의 합집합이고 $m = 0$이면 $\emptyset$이다. $a$가 $\boldsymbol{\Gamma}$의 상에 들지 않는 복소수이고 $f$가 정의역이 $\boldsymbol{\Gamma}$의 상을 포함하고 각 경로의 상 위에서 연속인 복소함수일 때
$$
\begin{aligned}
W(\boldsymbol{\Gamma}, a) &= \sum_{j=1}^{m} W(\Gamma_j, a), \\
\int_{\boldsymbol{\Gamma}} f &= \sum_{j=1}^{m} \int_{\Gamma_j} f
\end{aligned}
$$
로 정한다. $m = 0$이면 둘 다 빈 합 $0$이고, $m = 1$이면 $\Gamma_1$의 것과 같다. $\int_{\boldsymbol{\Gamma}} f$를 $\int_{\boldsymbol{\Gamma}} f(z)\,dz$로도 쓴다. 기호 $\boldsymbol{\Gamma}$, $W(\Gamma, a)$, $W(\boldsymbol{\Gamma}, a)$, $\int_{\boldsymbol{\Gamma}} f$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

다음이 성립한다. 아래에서 $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$은 닫힌 경로열의 유한 열이고 $K$는 그 상이다.

1. (잘 정의된다) $\Gamma = (\gamma_1, \dots, \gamma_k)$가 닫힌 경로열이고 $a$가 그 상에 들지 않는 복소수라 하자.
   - (i) $\Gamma$를 이어 매긴 모든 연속 경로 $\eta$에서
     $$
     \int_\Gamma \frac{1}{z - a}\,dz = 2\pi i\, W(\eta, a)
     $$
     이다. 따라서 $W(\eta, a)$는 $\eta$에 따라 달라지지 않는다. 또 $a \notin K$이면
     $$
     \int_{\boldsymbol{\Gamma}} \frac{1}{z - a}\,dz = 2\pi i\, W(\boldsymbol{\Gamma}, a)
     $$
     이다.
   - (ii) $k = 1$이고 $\gamma_1 = \gamma$이면 $W(\Gamma, a) = W(\hat\gamma, a)$이다.
   - (iii) (쪼개기) $n$이 자연수이고 $\gamma_j$가 $[a_j, b_j]$ 위의 C¹ 경로일 때, $1 \le l \le n$에서 $\gamma_{j,l}$을 $\gamma_j$를 $\bigl[a_j + \frac{l-1}{n}(b_j - a_j),\ a_j + \frac{l}{n}(b_j - a_j)\bigr]$로 제한한 것이라 하자. $\Gamma' = (\gamma_{1,1}, \dots, \gamma_{1,n}, \gamma_{2,1}, \dots, \gamma_{k,n})$은 상이 $\Gamma$와 같은 닫힌 경로열이고 $W(\Gamma', a) = W(\Gamma, a)$이다.
2. (상 밖에서의 값과 뒤집기)
   - (i) $A \subseteq \mathbb{C}$가 연결 부분집합이고 $A \cap K = \emptyset$이면 $A$의 모든 점 $b$, $b'$에서 $W(\boldsymbol{\Gamma}, b) = W(\boldsymbol{\Gamma}, b')$이다. 특히 $a \notin K$이면 실수 $r > 0$이 있어 $B(a, r) \cap K = \emptyset$이고 $B(a, r)$의 모든 점 $b$에서 $W(\boldsymbol{\Gamma}, b) = W(\boldsymbol{\Gamma}, a)$이다.
   - (ii) 복소수 $a$가 $K$의 모든 점 $z$에서 $|z| < |a|$를 만족하면 $a \notin K$이고 $W(\boldsymbol{\Gamma}, a) = 0$이다. 또 $K$의 모든 점 $z$에서 $|z| \le M$인 실수 $M$이 있다.
   - (iii) $\Gamma = (\gamma_1, \dots, \gamma_k)$가 닫힌 경로열이면 $\Gamma^- = (\gamma_k^-, \dots, \gamma_1^-)$은 상이 $\Gamma$와 같은 닫힌 경로열이고, 상에 들지 않는 $a$에서 $W(\Gamma^-, a) = -W(\Gamma, a)$이며, $\Gamma$의 각 경로의 상 위에서 연속인 $f$에서 $\int_{\Gamma^-} f = -\int_\Gamma f$이다.

아래에서 $U$는 $(\mathbb{C}, d)$의 열린집합이고 $f : U \to \mathbb{C}$는 정칙함수이다.

3. (**감는 수로 쓴 코시 적분 공식**) $K \subseteq U$이고 $\mathbb{C} - U$의 모든 점 $a$에서 $W(\boldsymbol{\Gamma}, a) = 0$이면, $U - K$의 모든 점 $z$에서
   $$
   \begin{aligned}
   &W(\boldsymbol{\Gamma}, z)\, f(z) \\
   &\quad = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\,d\zeta
   \end{aligned}
   $$
   이다.
4. (**감는 수로 쓴 코시 정리**) $K \subseteq U$이고 $\mathbb{C} - U$의 모든 점 $a$에서 $W(\boldsymbol{\Gamma}, a) = 0$이면
   $$
   \int_{\boldsymbol{\Gamma}} f = 0
   $$
   이다.
5. (감는 수가 같은 두 열) $\boldsymbol{\Delta}$도 닫힌 경로열의 유한 열이고, $\boldsymbol{\Gamma}$와 $\boldsymbol{\Delta}$의 상이 모두 $U$의 부분집합이며, $\mathbb{C} - U$의 모든 점 $a$에서 $W(\boldsymbol{\Gamma}, a) = W(\boldsymbol{\Delta}, a)$이면
   $$
   \int_{\boldsymbol{\Gamma}} f = \int_{\boldsymbol{\Delta}} f
   $$
   이다.
:::

:::english
Complex numbers and $i$ are as in the entry on complex numbers; the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus as in its entry; finite and empty sums of complex numbers as in the entry on them. The metric and topology of $\mathbb{C}$ and the open balls $B(a, r)$ are as in the entry on the metric of the complex plane; open sets are those of $(\mathbb{C}, d)$, and connected subsets as in the entry on connected spaces. Holomorphic functions are as in the entry on the complex derivative. C¹ paths, the reversed path $\gamma^-$, chains of paths with their images, and closed chains are as in the entry on paths; path integrals along paths and chains as in the entry on path integrals. A continuous path parametrizing a chain is as in the entry on homotopy invariance of path integrals. The winding number $W(\eta, a)$ of a continuous path and the path $\hat\gamma$ on $[0, 1]$ obtained from a function on $[\alpha, \beta]$ are as in the entry on the winding number.

**Winding number of a closed chain.** Let $\Gamma$ be a closed chain of paths and $a$ a complex number not in its image. If $\eta$ is a continuous path parametrizing $\Gamma$, then $\eta(0) = \eta(1)$ and the image of $\eta$ is that of $\Gamma$, so $W(\eta, a)$ is defined. By (1)(i) below this integer is the same for every choice of $\eta$. We call it the **winding number** of $\Gamma$ about $a$ and write $W(\Gamma, a)$.

**Finite sequences of closed chains.** If $m$ is an integer with $m \ge 0$ and $\Gamma_1, \dots, \Gamma_m$ are closed chains, we call $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$ a **finite sequence of closed chains**. Each $\Gamma_j$ is closed by itself; the end point of $\Gamma_j$ is not required to be the starting point of $\Gamma_{j+1}$. The **image** of $\boldsymbol{\Gamma}$ is the union of the $m$ images, and is $\emptyset$ if $m = 0$. If $a$ is a complex number not in the image of $\boldsymbol{\Gamma}$ and $f$ is a complex function whose domain contains the image of $\boldsymbol{\Gamma}$ and which is continuous on the image of each path, we put
$$
\begin{aligned}
W(\boldsymbol{\Gamma}, a) &= \sum_{j=1}^{m} W(\Gamma_j, a), \\
\int_{\boldsymbol{\Gamma}} f &= \sum_{j=1}^{m} \int_{\Gamma_j} f.
\end{aligned}
$$
If $m = 0$ both are the empty sum $0$, and if $m = 1$ they are those of $\Gamma_1$. We also write $\int_{\boldsymbol{\Gamma}} f(z)\,dz$ for $\int_{\boldsymbol{\Gamma}} f$. The symbols $\boldsymbol{\Gamma}$, $W(\Gamma, a)$, $W(\boldsymbol{\Gamma}, a)$ and $\int_{\boldsymbol{\Gamma}} f$ are used with this meaning in this entry and wherever it is cited.

The following hold. Below, $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$ is a finite sequence of closed chains and $K$ is its image.

1. (Well defined) Let $\Gamma = (\gamma_1, \dots, \gamma_k)$ be a closed chain and $a$ a complex number not in its image.
   - (i) For every continuous path $\eta$ parametrizing $\Gamma$,
     $$
     \int_\Gamma \frac{1}{z - a}\,dz = 2\pi i\, W(\eta, a).
     $$
     Hence $W(\eta, a)$ does not depend on $\eta$. Moreover, if $a \notin K$, then
     $$
     \int_{\boldsymbol{\Gamma}} \frac{1}{z - a}\,dz = 2\pi i\, W(\boldsymbol{\Gamma}, a).
     $$
   - (ii) If $k = 1$ and $\gamma_1 = \gamma$, then $W(\Gamma, a) = W(\hat\gamma, a)$.
   - (iii) (Subdivision) Let $n$ be a natural number, let $\gamma_j$ be a C¹ path on $[a_j, b_j]$, and for $1 \le l \le n$ let $\gamma_{j,l}$ be the restriction of $\gamma_j$ to $\bigl[a_j + \frac{l-1}{n}(b_j - a_j),\ a_j + \frac{l}{n}(b_j - a_j)\bigr]$. Then $\Gamma' = (\gamma_{1,1}, \dots, \gamma_{1,n}, \gamma_{2,1}, \dots, \gamma_{k,n})$ is a closed chain with the same image as $\Gamma$, and $W(\Gamma', a) = W(\Gamma, a)$.
2. (Values off the image, and reversal)
   - (i) If $A \subseteq \mathbb{C}$ is a connected subset and $A \cap K = \emptyset$, then $W(\boldsymbol{\Gamma}, b) = W(\boldsymbol{\Gamma}, b')$ for all points $b$, $b'$ of $A$. In particular, if $a \notin K$ there is a real $r > 0$ such that $B(a, r) \cap K = \emptyset$ and $W(\boldsymbol{\Gamma}, b) = W(\boldsymbol{\Gamma}, a)$ for all points $b$ of $B(a, r)$.
   - (ii) If a complex number $a$ satisfies $|z| < |a|$ for all points $z$ of $K$, then $a \notin K$ and $W(\boldsymbol{\Gamma}, a) = 0$. Moreover there is a real $M$ with $|z| \le M$ for all points $z$ of $K$.
   - (iii) If $\Gamma = (\gamma_1, \dots, \gamma_k)$ is a closed chain, then $\Gamma^- = (\gamma_k^-, \dots, \gamma_1^-)$ is a closed chain with the same image as $\Gamma$; $W(\Gamma^-, a) = -W(\Gamma, a)$ for $a$ not in the image; and $\int_{\Gamma^-} f = -\int_\Gamma f$ for $f$ continuous on the image of each path of $\Gamma$.

Below, $U$ is an open set of $(\mathbb{C}, d)$ and $f : U \to \mathbb{C}$ is holomorphic.

3. (**Cauchy's integral formula in terms of winding numbers**) If $K \subseteq U$ and $W(\boldsymbol{\Gamma}, a) = 0$ for all points $a$ of $\mathbb{C} - U$, then for all points $z$ of $U - K$
   $$
   \begin{aligned}
   &W(\boldsymbol{\Gamma}, z)\, f(z) \\
   &\quad = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\,d\zeta.
   \end{aligned}
   $$
4. (**Cauchy's theorem in terms of winding numbers**) If $K \subseteq U$ and $W(\boldsymbol{\Gamma}, a) = 0$ for all points $a$ of $\mathbb{C} - U$, then
   $$
   \int_{\boldsymbol{\Gamma}} f = 0.
   $$
5. (Two sequences with equal winding numbers) If $\boldsymbol{\Delta}$ is also a finite sequence of closed chains, the images of $\boldsymbol{\Gamma}$ and $\boldsymbol{\Delta}$ are both subsets of $U$, and $W(\boldsymbol{\Gamma}, a) = W(\boldsymbol{\Delta}, a)$ for all points $a$ of $\mathbb{C} - U$, then
   $$
   \int_{\boldsymbol{\Gamma}} f = \int_{\boldsymbol{\Delta}} f.
   $$
:::

## 직관

별 모양 열린집합에서는 정칙함수를 어떤 닫힌 경로열로 적분해도 $0$이었습니다. 구멍이 있는 열린집합에서는 그렇지 않습니다. $1/z$를 단위원 위에서 적분하면 $2\pi i$입니다. (4)는 이것이 유일한 장애라고 말합니다. $U$ 밖의 점 $a$마다 $1/(z - a)$라는 정칙함수가 있고, 그 적분은 $a$ 둘레의 감는 수를 셉니다. 이 함수들의 적분이 모두 $0$이면 $U$ 위의 다른 모든 정칙함수의 적분도 $0$입니다. 시험해 볼 함수가 이것으로 충분한 것입니다.

경로 하나가 아니라 유한 열을 쓰는 것은 구멍을 다룰 때 편하기 때문입니다. 가운데에 구멍이 하나 있는 원환의 바깥쪽 원을 따라 도는 경로만으로는 가정이 성립하지 않습니다. 안쪽 원을 거꾸로 도는 경로를 함께 넣으면 구멍 둘레의 감는 수의 합이 $1 - 1 = 0$이 되어 (4)를 쓸 수 있습니다. (5)는 이것을 바깥쪽과 안쪽의 적분이 같다는 말로 바꿉니다.

증명은 (3)을 먼저 하고 (4)를 끌어냅니다. (3)의 양변의 차는 $z$의 함수로서
$$
h(z) = \int_{\boldsymbol{\Gamma}} \frac{f(\zeta) - f(z)}{\zeta - z}\,d\zeta
$$
입니다. $z$가 $K$ 위에 있어도 이 식은 뜻이 있습니다. $\zeta = z$에서 비는 값은 $f'(z)$로 채우면 되기 때문입니다. 그래서 $h$는 $U$ 전체에서 정칙입니다. 한편 감는 수가 $0$인 점에서는 $f(z)$가 있는 항이 사라져 $h(z) = \int_{\boldsymbol{\Gamma}} f(\zeta)/(\zeta - z)\,d\zeta$이고, 이 식은 $f(z)$를 쓰지 않으므로 $U$ 밖에서도 뜻이 있습니다. 가정은 바로 여기서 쓰입니다. $U$ 밖의 점은 모두 감는 수가 $0$이므로 두 식을 이으면 $\mathbb{C}$ 전체의 정칙함수가 되고, 멀리 가면 $0$에 가까워지므로 리우빌 정리에 의해 $0$입니다.

## 증명

:::idea
(1) 각 경로 위에서 $\gamma_j'(\gamma_j - a)^{-1}$을 적분해 $\gamma_j - a$의 연속 로그를 만들고 이어 붙인다. (3) $g(\zeta, z) = (f(\zeta) - f(z))/(\zeta - z)$를 대각에서 $f'$으로 채우면 연속이고 $z$에 대해 정칙이다. $h_1(z) = \int g(\zeta, z)\,d\zeta$($U$에서)와 $h_2(z) = \int f(\zeta)(\zeta - z)^{-1}\,d\zeta$(감는 수가 $0$인 점에서)는 겹치는 곳에서 같으므로 정함수 하나가 되고, 리우빌 정리에 의해 $0$이다. (4) $K$ 밖의 점 $z_0 \in U$를 잡아 (3)을 $(\zeta - z_0)f(\zeta)$에 쓴다.
:::

:::hint
$f(\zeta) - f(z) - f'(p)(\zeta - z)$를 $z$에서 $\zeta$로 가는 선분 경로 위의 적분으로 써 보라.
:::

:::hint
(4)를 (3)에서 얻으려면, 적분 공식의 $f(\zeta)/(\zeta - z)$에서 분모가 지워지는 함수를 대신 넣으면 된다.
:::

:::proof
아래에서 "실변수 미분 (5)"는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 번호, "원시함수 (1)"은 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 번호, "감는 수의 성질 (7)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호이다. 경로열의 상이 콤팩트이고 공집합이 아니라는 것은 [[path-in-the-complex-plane|경로]]의 (1)에 의한다. $K$는 유한 개의 콤팩트 집합의 합집합이므로 닫힌집합이고 유계이며([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)), 따라서 콤팩트이다($m = 0$이면 $K = \emptyset$).

**(1)의 (i).** $\gamma_j$가 $[a_j, b_j]$ 위의 C¹ 경로라 하자. $s \in [a_j, b_j]$에서의 값이 $\gamma_j'(s)(\gamma_j(s) - a)^{-1}$인 함수 $g_j$는 연산 (3), (4)에 의해 연속이므로, [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (2)에 의해 $F_j(t) = \int_{a_j}^{t} g_j$는 $F_j' = g_j$, $F_j(a_j) = 0$인 연속미분가능한 함수이고, 경로 적분의 정의에 의해 $F_j(b_j) = \int_{\gamma_j} (z - a)^{-1}\,dz$이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1), 원시함수 (1), 실변수 미분 (4), (5)에 의해 $(\gamma_j - a)\exp(-F_j)$는 미분가능하고 그 도함수는
$$
\begin{aligned}
&\gamma_j' \exp(-F_j) \\
&\quad - (\gamma_j - a) \exp(-F_j)\, g_j = 0
\end{aligned}
$$
이다. 실변수 미분 (7)에 의해 이 함수는 상수함수이고 $a_j$에서의 값은 $\gamma_j(a_j) - a$이므로, $[a_j, b_j]$의 모든 $t$에서
$$
\gamma_j(t) - a = (\gamma_j(a_j) - a)\exp(F_j(t))
$$
이다.

$\eta$를 $0 = t_0 < \dots < t_k = 1$로 $\Gamma$를 이어 매긴 연속 경로라 하고, [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(c) = \eta(0) - a$인 복소수 $c$를 잡는다. $s \in [0, 1]$에서
$$
\begin{aligned}
&L\bigl((1 - s)t_{j-1} + s t_j\bigr) \\
&\quad = c + \sum_{l=1}^{j-1} F_l(b_l) \\
&\qquad + F_j\bigl(a_j + s(b_j - a_j)\bigr)
\end{aligned}
$$
로 $L : [0, 1] \to \mathbb{C}$를 정한다. $t_j$($1 \le j < k$)에서 두 식의 값은 모두 $c + \sum_{l=1}^{j} F_l(b_l)$이므로 $L$은 잘 정해지고, 각 $[t_{j-1}, t_j]$에서 연속이므로 [[pasting-lemma]]의 (3)을 되풀이해 $L$은 연속이다. 또 모든 $t$에서 $\exp(L(t)) = \eta(t) - a$이다. $j$에 대한 귀납으로, $\exp(L(t_{j-1})) = \eta(t_{j-1}) - a = \gamma_j(a_j) - a$이면 $[t_{j-1}, t_j]$에서 $\exp(L)$은 $(\gamma_j(a_j) - a)\exp(F_j) = \gamma_j - a$의 대응하는 값이고, 이것은 $\eta - a$의 값이다. 따라서 [[winding-number|감는 수]]의 (3)에 의해
$$
\begin{aligned}
2\pi i\, W(\eta, a) &= L(1) - L(0) \\
&= \sum_{j=1}^{k} F_j(b_j) \\
&= \int_\Gamma \frac{1}{z - a}\,dz
\end{aligned}
$$
이다. 왼쪽 끝을 $2\pi i$로 나눈 값이 $\eta$를 쓰지 않은 적분으로 정해지므로 $W(\eta, a)$는 $\eta$에 따라 달라지지 않는다. $\Gamma_1, \dots, \Gamma_m$에서의 식을 더하면 $\boldsymbol{\Gamma}$의 식을 얻는다.

**(1)의 (ii)와 (iii).** $\gamma$가 $[\alpha, \beta]$ 위의 경로이면 $\hat\gamma(s) = \gamma(\alpha + s(\beta - \alpha))$이고, 이것은 $t_0 = 0$, $t_1 = 1$로 $(\gamma)$를 이어 매긴 연속 경로이다. (iii)에서 $\gamma_{j,l}$은 실변수 미분 (2)에 의해 C¹ 경로이고 이웃한 끝점과 시작점이 같으므로 $\Gamma'$은 경로열이며, 시작점과 끝점, 상이 $\Gamma$와 같다. $\eta$가 $t_0 < \dots < t_k$로 $\Gamma$를 이어 매긴 연속 경로이면, 각 $[t_{j-1}, t_j]$를 $n$등분한 점들로 $\eta$는 $\Gamma'$을 이어 매긴 연속 경로이기도 하다. 두 경우 모두 (i)에 의해 감는 수가 같다.

**(2).** (i)의 첫 문장은 $\Gamma_j$마다 이어 매긴 연속 경로에 감는 수의 성질 (7)의 (ii)를 써서 더한 것이다. $a \notin K$이면 $K$가 닫힌집합이므로 $B(a, r) \cap K = \emptyset$인 $r > 0$이 있고, 감는 수의 성질 (7)의 (i)을 더하면 둘째 문장이다. (ii)의 첫 문장은 감는 수의 성질 (8)을 더한 것이고($m = 0$이면 $W(\boldsymbol{\Gamma}, a) = 0$이다), 둘째 문장은 $K$가 유계라는 것이다. (iii)에서 $\gamma_{j+1}^-$의 끝점 $\gamma_{j+1}(a_{j+1})$은 $\gamma_j^-$의 시작점 $\gamma_j(b_j)$와 같으므로 $\Gamma^-$은 닫힌 경로열이고 상은 $\Gamma$와 같다([[path-in-the-complex-plane|경로]]의 (4)). $\int_{\Gamma^-} f = -\int_\Gamma f$는 [[path-integral|경로 적분]]의 (2)를 더한 것이고, $f(z) = (z - a)^{-1}$에 쓰고 (1)의 (i)로 옮기면 $W(\Gamma^-, a) = -W(\Gamma, a)$이다.

**(3)의 준비: 함수 $g$.** $m = 0$이면 (3)의 양변은 모두 $0$이다. $m \ge 1$이라 하자. 그러면 $K \ne \emptyset$이다. $\boldsymbol{\Gamma}$의 모든 경로를 차례로 늘어놓아 $\delta_1, \dots, \delta_N$이라 하고 $\delta_j$가 $[\alpha_j, \beta_j]$ 위의 경로라 하자. $\int_{\boldsymbol{\Gamma}}$는 $\int_{\delta_j}$의 합이다. $\zeta, z \in U$에서
$$
\begin{aligned}
g(\zeta, z) &= \frac{f(\zeta) - f(z)}{\zeta - z} \quad (\zeta \ne z), \\
g(z, z) &= f'(z)
\end{aligned}
$$
로 $g : U \times U \to \mathbb{C}$를 정한다.

$g$는 연속이다. $U \times U$에는 최대 거리를 주며, 그 위상은 곱위상이다([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)). $p \ne q$이면 $(p, q)$를 품고 $\zeta \ne z$인 점만 갖는 열린집합 위에서 $g$는 연속함수의 몫이므로 $(p, q)$에서 연속이다(연산 (3), (4)). $(p, p)$를 보자. $\varepsilon > 0$이라 하자. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 연속이므로, 실수 $r > 0$이 있어 $B(p, r) \subseteq U$이고 $B(p, r)$의 모든 $w$에서 $|f'(w) - f'(p)| \le \varepsilon$이다. $\zeta, z \in B(p, r)$라 하자. $\zeta = z$이면 $|g(\zeta, z) - f'(p)| \le \varepsilon$이다. $\zeta \ne z$이면 선분 경로 $\sigma_{z,\zeta}$의 상은 $B(p, r)$의 부분집합이고([[path-in-the-complex-plane|경로]]의 (2)), 원시함수 (2)의 (i)과 [[path-integral|경로 적분]]의 (4)에 의해
$$
\begin{aligned}
&f(\zeta) - f(z) - f'(p)(\zeta - z) \\
&\quad = \int_{\sigma_{z,\zeta}} \bigl(f'(w) - f'(p)\bigr)\,dw
\end{aligned}
$$
이다. [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (1), (2)에 의해 오른쪽의 절댓값은 $\varepsilon|\zeta - z|$ 이하이므로 $|g(\zeta, z) - f'(p)| \le \varepsilon$이다. 따라서 $g$는 $(p, p)$에서 연속이다.

또 $\zeta \in U$를 고정하면 $z$에서의 값이 $g(\zeta, z)$인 함수 $U \to \mathbb{C}$는 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)를 $h = f$, $a = \zeta$에 쓴 함수 $\varphi$이므로 정칙함수이다.

**$U$ 위의 함수 $h_1$.** $z \in U$에서
$$
h_1(z) = \int_{\boldsymbol{\Gamma}} g(\zeta, z)\,d\zeta
$$
로 둔다. 이것은 $\int_{\alpha_j}^{\beta_j} g(\delta_j(t), z)\,\delta_j'(t)\,dt$를 $j$에 대해 더한 것이다. $(t, z)$에서의 값이 $g(\delta_j(t), z)\,\delta_j'(t)$인 함수 $[\alpha_j, \beta_j] \times U \to \mathbb{C}$는 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)와 연산 (3)에 의해 연속이고, $t$를 고정하면 $z$에 대해 정칙이다. [[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]의 (1)에 의해 각 적분은 $z$의 정칙함수이고, 그 유한 합 $h_1$도 정칙함수이다.

**감는 수가 $0$인 점 위의 함수 $h_2$.** $V = \{z \in \mathbb{C} - K : W(\boldsymbol{\Gamma}, z) = 0\}$으로 두자. (2)의 (i)에 의해 $V$는 열린집합이다. $K \subseteq U$이고 $\mathbb{C} - U$에서 감는 수가 $0$이라는 가정에 의해 $\mathbb{C} - U \subseteq V$이고, 따라서 $U \cup V = \mathbb{C}$이다. $z \in V$에서
$$
h_2(z) = \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\,d\zeta
$$
로 둔다. $(t, z)$에서의 값이 $f(\delta_j(t))\,\delta_j'(t)\,(\delta_j(t) - z)^{-1}$인 함수 $[\alpha_j, \beta_j] \times V \to \mathbb{C}$는 분모가 $0$이 되지 않아 연속이고, $t$를 고정하면 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $z$에 대해 정칙이다. 앞에서와 같이 $h_2$는 정칙함수이다.

$z \in U \cap V$이면 $z \notin K$이므로, [[path-integral|경로 적분]]의 (1)과 이 항목의 (1)의 (i)에 의해
$$
\begin{aligned}
h_1(z) &= \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\,d\zeta \\
&\quad - f(z) \int_{\boldsymbol{\Gamma}} \frac{1}{\zeta - z}\,d\zeta \\
&= h_2(z) - 2\pi i\, W(\boldsymbol{\Gamma}, z) f(z) \\
&= h_2(z)
\end{aligned}
$$
이다. 따라서 $U$에서 $h_1$, $V$에서 $h_2$와 같은 함수 $h : \mathbb{C} \to \mathbb{C}$가 정해지고, [[complex-derivative|복소 미분]]의 (4)의 (ii)에 의해 $h$는 정함수이다.

**$h$는 $0$이다.** (2)의 (ii)에 의해 $K$의 모든 점에서 $|\zeta| \le R$인 실수 $R > 0$이 있고, [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)에 의해 $K$에서 $|f| \le M$인 실수 $M$이 있다. $\ell$을 $\delta_1, \dots, \delta_N$의 길이의 합이라 하자. $|z| > R$이면 (2)의 (ii)에 의해 $z \in V$이고, $K$의 모든 $\zeta$에서 $|\zeta - z| \ge |z| - R$이므로
$$
|h(z)| = |h_2(z)| \le \frac{M\ell}{|z| - R}
$$
이다. 따라서 $|z| \ge R + 1$이면 $|h(z)| \le M\ell$이고, $|z| \le R + 1$인 $z$ 전체는 콤팩트이므로 거기에서도 $|h|$는 유계이다. [[liouville-theorem|리우빌 정리]]의 (1)에 의해 $h$는 어떤 상수 $c$이다. $R$보다 큰 모든 실수 $x$에서 $|c| \le M\ell/(x - R)$이므로 $c = 0$이다.

**(3)의 결론.** $z \in U - K$이면
$$
\begin{aligned}
0 = h_1(z) &= \int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - z}\,d\zeta \\
&\quad - 2\pi i\, W(\boldsymbol{\Gamma}, z) f(z)
\end{aligned}
$$
이므로 (3)이 성립한다.

**(4).** $m = 0$이면 적분은 $0$이다. $m \ge 1$이라 하자. $K \ne \emptyset$이다. $U - K \ne \emptyset$임을 보인다. $U = K$라면 $U$는 공집합이 아니고 열려 있으면서 닫혀 있다. [[star-shaped-open-set|별 모양 열린집합]]의 (1), (2)에 의해 $\mathbb{C}$는 영역, 곧 연결인 열린집합이다. [[connected-space|연결공간]]의 (1)에 의해 $K = U = \mathbb{C}$인데, $K$는 유계이고 $\mathbb{C}$는 유계가 아니므로 모순이다. $z_0 \in U - K$를 하나 잡고 $\varphi(\zeta) = (\zeta - z_0)f(\zeta)$로 두면 $\varphi : U \to \mathbb{C}$는 정칙함수이고 $\varphi(z_0) = 0$이다. (3)을 $\varphi$와 $z_0$에 쓰면
$$
\begin{aligned}
\int_{\boldsymbol{\Gamma}} f &= \int_{\boldsymbol{\Gamma}} \frac{\varphi(\zeta)}{\zeta - z_0}\,d\zeta \\
&= 2\pi i\, W(\boldsymbol{\Gamma}, z_0)\,\varphi(z_0) = 0
\end{aligned}
$$
이다.

**(5).** $\boldsymbol{\Delta} = (\Delta_1, \dots, \Delta_n)$이라 하자. 닫힌 경로열의 유한 열 $(\Gamma_1, \dots, \Gamma_m, \Delta_1^-, \dots, \Delta_n^-)$의 상은 $U$의 부분집합이고, (2)의 (iii)에 의해 $\mathbb{C} - U$의 모든 점 $a$에서 그 감는 수는 $W(\boldsymbol{\Gamma}, a) - W(\boldsymbol{\Delta}, a) = 0$이다. (4)에 의해 그 위의 $f$의 적분은 $0$이고, (2)의 (iii)에 의해 그 적분은 $\int_{\boldsymbol{\Gamma}} f - \int_{\boldsymbol{\Delta}} f$이다.
:::

## 예시와 반례

:::example[원환의 두 원]
$U = \mathbb{C} - \{0\}$으로 두고 $\Gamma_1 = (\gamma_{0,3})$, $\Gamma_2 = (\gamma_{0,1}^-)$라 합시다. $\boldsymbol{\Gamma} = (\Gamma_1, \Gamma_2)$의 상은 반지름이 $3$과 $1$인 두 원이고 $U$의 부분집합입니다. $U$ 밖의 점은 $0$뿐이고 [[winding-number-as-integral|감는 수와 경로 적분]]의 (3)에 의해 $W(\boldsymbol{\Gamma}, 0) = 1 - 1 = 0$이므로 (3)과 (4)의 가정이 성립합니다.

$f(\zeta) = 1/\zeta$와 $z = 2$로 (3)을 확인해 봅시다. $W(\boldsymbol{\Gamma}, 2) = 1 - 0 = 1$이므로 (3)의 왼쪽은 $\frac12$입니다. 오른쪽에서는 $\zeta \ne 0, 2$일 때
$$
\frac{1}{\zeta(\zeta - 2)} = \frac12 \left( \frac{1}{\zeta - 2} - \frac{1}{\zeta} \right)
$$
이므로 (1)의 (i)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} \frac{1}{\zeta(\zeta - 2)}\,d\zeta \\
&\quad = \frac12 \bigl( W(\boldsymbol{\Gamma}, 2) - W(\boldsymbol{\Gamma}, 0) \bigr) = \frac12
\end{aligned}
$$
입니다.

(5)는 $\mathbb{C} - \{0\}$ 위의 모든 정칙함수 $f$에서 $\int_{\gamma_{0,3}} f = \int_{\gamma_{0,1}} f$라고 말합니다. [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]가 원환을 조각내어 얻은 등식이 여기서는 두 원의 감는 수를 견주는 것으로 나옵니다.
:::

:::example[별 모양 열린집합]
$U$가 별 모양 열린집합이면([[star-shaped-open-set|별 모양 열린집합]]) 상이 $U$의 부분집합인 모든 닫힌 경로열 $\Gamma$에서 (4)의 가정이 저절로 성립합니다. $a \in \mathbb{C} - U$이면 $z$에서의 값이 $1/(z - a)$인 함수가 $U$ 위에서 정칙이므로, [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (3)에 의해 $\int_\Gamma (z - a)^{-1}\,dz = 0$이고, (1)의 (i)에 의해 $W(\Gamma, a) = 0$입니다. 그래서 (4)는 별 모양 열린집합의 코시 정리를 특수한 경우로 갖습니다. 다만 (4)의 증명은 별 모양 열린집합의 코시 정리에서 나온 정리들을 쓰므로, 이것이 그 정리의 다른 증명이 되지는 않습니다.
:::

:::counterexample[구멍을 도는 단위원과 1/z]
$U = \mathbb{C} - \{0\}$, $\boldsymbol{\Gamma} = ((\gamma_{0,1}))$, $f(z) = 1/z$로 둡시다. $\boldsymbol{\Gamma}$의 상은 $U$의 부분집합이고 $f$는 $U$에서 정칙이지만 $\int_{\boldsymbol{\Gamma}} f = 2\pi i \ne 0$입니다. $U$ 밖의 점 $0$ 둘레의 감는 수가 $1$이어서 (4)의 가정이 깨져 있습니다. $U$ 밖의 점이 하나뿐이어도 그 점의 감는 수를 빼놓을 수 없습니다.
:::

:::counterexample[닫히지 않은 두 선분 경로로 된 열]
유한 열의 각 항은 그 안에서 닫혀 있어야 합니다. $\sigma_{0,1}$과 $\sigma_{1,0}$을 이은 경로열 $(\sigma_{0,1}, \sigma_{1,0})$은 닫힌 경로열이지만, $\sigma_{0,1}$ 하나로 된 경로열과 $\sigma_{1,0}$ 하나로 된 경로열은 닫혀 있지 않습니다. 닫혀 있지 않은 항을 허락하면 $W$를 정할 수 없습니다. $a = -1$이면 $\int_{\sigma_{0,1}} (z + 1)^{-1}\,dz = \ln 2$인데, 이 값을 $2\pi i$로 나누면 정수가 아닙니다.
:::

## 확인 질문

:::check[두 점을 뺀 평면에서 감는 수가 2 와 −1 인 경로열의 적분은 얼마인가?]
$U = \mathbb{C} - \{0, 1\}$이고 $f : U \to \mathbb{C}$가 정칙함수라 합시다. 원 경로 $\gamma_{0,1/2}$와 $\gamma_{1,1/2}$ 위의 $f$의 적분을 $A$와 $B$라 합시다. $\Gamma$가 상이 $U$의 부분집합인 닫힌 경로열이고 $W(\Gamma, 0) = 2$, $W(\Gamma, 1) = -1$이면
$$
\boldsymbol{\Delta} = \bigl((\gamma_{0,1/2}), (\gamma_{0,1/2}), (\gamma_{1,1/2}^-)\bigr)
$$
도 $0$과 $1$ 둘레에서 감는 수가 $2$와 $-1$입니다($1$은 첫째 원의 바깥에 있고 $0$은 둘째 원의 바깥에 있습니다). (5)에 의해 $\int_\Gamma f = 2A - B$입니다. $\Gamma$의 모양은 몰라도 됩니다.
:::

:::check[$m = 0$일 때 (3), (4), (5)는 무엇을 말하는가?]
상은 $\emptyset$이고 감는 수와 적분은 모두 $0$입니다. (3)과 (4)는 $0 = 0$입니다. (5)에서 $\boldsymbol{\Delta}$만 $m = 0$인 열로 잡으면 $\boldsymbol{\Gamma}$에 대한 (4)가 됩니다. 그래서 (4)는 (5)의 특수한 경우이기도 합니다.
:::
