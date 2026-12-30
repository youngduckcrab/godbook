---
title: 유한 순환군의 확대
title_en: "Extensions of a Finite Cyclic Group"
aliases: [순환군의 2차 코호몰로지, 순환군의 확대, second cohomology of a finite cyclic group, extensions of a cyclic group]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 몫이 원소가 n 개인 순환군인 확대는 생성원의 원상 t 의 n 제곱이 핵의 어느 불변원인가로 정해진다. t 를 바꾸면 이 불변원은 노름만큼 달라진다. 따라서 유한 순환군의 2차 코호몰로지 군은 불변원의 군을 노름의 상으로 나눈 몫군과 동형이다.
requires: [cyclic-subgroup, g-module, invariants-and-norm-map, extension-with-abelian-kernel, factor-set-of-an-extension, low-degree-cocycles, order-of-an-element, order-divides-group-order, extension-from-a-factor-set, second-cohomology-classifies-extensions, first-isomorphism-theorem, recognizing-dihedral-group, quaternion-group]
proof: full
sources:
  - ref: chen-brauer-group-of-rational-numbers
    loc: "4.2절, Definition 4.2.2 와 그 다음 문단 p.26, Theorem 4.2.5 와 그 증명 pp.27–28"
    checked: original
    note: "출처는 순환 확대 L/k 의 군과 가군 L^× 에서 (1)의 γ_c 와 같은 꼴의 factor set 을 쓰고, u = u_σ 의 거듭제곱을 새 기저로 삼아 uⁿ = r 을 얻는다. Theorem 4.2.5 는 k^×/N(L^×) ≅ Br(L/k) 이고, 그 증명에서 k^×/N(L^×) ≅ H²(G, L^×) 를 보인다. (2)와 (4)는 일반의 가군과 군의 확대에서 말한 것이다. 출처의 증명은 코경계의 식을 직접 풀고, 이 항목은 갈라짐과 생성원의 원상을 쓴다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/FiniteCyclic.lean:76–86 (groupCohomologyIsoEven), 95–100 (groupCohomologyπEven_eq_zero_iff)"
    checked: original
    note: "유한 순환군의 0 이 아닌 짝수 차수의 코호몰로지가 노름 사상과 ρ(g) − 1 로 만든 짧은 복합체의 호몰로지와 동형이라는 것이다. 차수 2 에서 (4)이다. 출처는 주기적인 분해를 쓴다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, Definition 2.2 p.15; 2.4절, Proposition 2.15 p.22"
    checked: original
    note: "출처는 유한군의 0차 테이트 코호몰로지를 M^G/Nm_G(M) 으로 정하고, 유한 순환군의 테이트 코호몰로지가 차수를 2 만큼 옮겨도 같다는 것을 보인다. 둘을 0차와 2차에 쓰면 (4)의 동형을 얻는다."
  - ref: hatui-singla-projective-representations
    loc: "1절, Remark 1.0.10 과 그 증명 pp.4–5"
    checked: original
    note: "출처는 유한 순환군에서 H²(G, ℂ^×) = 1 임을 ρ(g)ⁿ 이 스칼라라는 것과 그 n제곱근을 골라 보인다. (6)을 A = ℂ^× 에 쓴 것과 같은 결론이고, 생성원의 n제곱을 보는 것은 (2), (3)과 같은 발상이다."
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/UpDown.lean:492–499 (evenTrivialInt)"
    checked: original
    note: "원소가 N개인 순환군이 ℤ 에 자명하게 작용할 때 0 이 아닌 짝수 차수의 코호몰로지가 ℤ/Nℤ 와 동형이라는 것이다. 예시 '계수가 정수인 경우'의 앞부분은 차수가 2 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 원소가 $n$개인 유한 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이며 $A$가 [[g-module|Q-가군]]이라 하자. 그러면 $Q$의 원소는 $0 \le i \le n - 1$인 정수 $i$ 하나마다 하나씩 $\sigma^i$ 꼴로 적힌다. $A^Q$와 $\operatorname{Nm}_Q$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이고, $\operatorname{Nm}_Q(a) = \sum_{i=0}^{n-1} \sigma^i a$이다. $Q$-가군 $A$에 의한 확대와 동치는 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것이고, 인자계와 확대의 류 $[E]$는 [[factor-set-of-an-extension|확대의 인자계]]의 것이다. $c \in A^Q$에 대하여 함수 $\gamma_c : Q \times Q \to A$를 $0 \le i, k \le n - 1$인 정수 $i$, $k$에서
$$
\gamma_c(\sigma^i, \sigma^k) =
\begin{cases}
0 & (i + k < n) \\
c & (i + k \ge n)
\end{cases}
$$
로 정하자. 다음이 성립한다.

1. (코사이클) $c, c' \in A^Q$이면 $\gamma_c$는 [[low-degree-cocycles|정규화된 2-코사이클]]이고 $\gamma_{c+c'} = \gamma_c + \gamma_{c'}$이다.
2. (생성원의 원상) $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대이고 $t \in E$가 $\pi(t) = \sigma$라 하자. $t^n = j(c)$인 $c \in A$가 정확히 하나 있고 $c \in A^Q$이다. $s_t(\sigma^i) = t^i$($0 \le i \le n - 1$)로 정한 $s_t : Q \to E$는 $s_t(e) = e$인 단면이고 그 인자계는 $\gamma_c$이다. 따라서 $[E] = [\gamma_c]$이다.
3. (원상 바꾸기) (2)에서 $\pi(t') = \sigma$인 $t' \in E$는 정확히 $a \in A$에 대한 $j(a)t$이고, $(j(a)t)^n = j(c + \operatorname{Nm}_Q(a))$이다.
4. (2차 코호몰로지) $c$를 $[\gamma_c]$로 보내는 함수 $A^Q \to H^2(Q, A)$는 전사인 준동형이고 그 핵은 $\operatorname{Nm}_Q(A)$이다. 따라서 $c + \operatorname{Nm}_Q(A)$를 $[\gamma_c]$로 보내는
   $$
   A^Q / \operatorname{Nm}_Q(A) \to H^2(Q, A)
   $$
   는 동형사상이다. $Q$의 $Q$-가군 $A$에 의한 확대 $(E, j, \pi)$의 류에 대응하는 것은 (2)의 $c$의 잉여류 $c + \operatorname{Nm}_Q(A)$이다.
5. (확대로 읽기) $c \in A^Q$이면 $Q$의 $Q$-가군 $A$에 의한 확대 $(E, j, \pi)$와 $\pi(t) = \sigma$, $t^n = j(c)$인 $t \in E$가 있다. $c, c' \in A^Q$에 대하여 이렇게 얻은 두 확대가 동치인 것은 정확히 $c - c' \in \operatorname{Nm}_Q(A)$일 때이다. (2)의 확대가 갈라지는 것은 정확히 $c \in \operatorname{Nm}_Q(A)$일 때이다.
6. (자명한 작용) $A$가 자명한 $Q$-가군이면 $A^Q = A$이고 $\operatorname{Nm}_Q(A) = nA = \{n \cdot a : a \in A\}$이다. 따라서 $H^2(Q, A) \cong A/nA$이다.
:::

:::english
Let $Q$ be a finite cyclic group with $n$ elements, let $\sigma$ be a generator of it, and let $A$ be a $Q$-module. Then each element of $Q$ is $\sigma^i$ for exactly one integer $i$ with $0 \le i \le n - 1$. $A^Q$ and $\operatorname{Nm}_Q$ are those of the entry on invariants and the norm map, and $\operatorname{Nm}_Q(a) = \sum_{i=0}^{n-1} \sigma^i a$. Extensions by the $Q$-module $A$ and equivalence are those of the entry on extensions with abelian kernel, and factor sets and the class $[E]$ of an extension are those of the entry on factor sets. For $c \in A^Q$ define a function $\gamma_c : Q \times Q \to A$ by
$$
\gamma_c(\sigma^i, \sigma^k) =
\begin{cases}
0 & (i + k < n) \\
c & (i + k \ge n)
\end{cases}
$$
for integers $i$, $k$ with $0 \le i, k \le n - 1$. The following hold.

1. (Cocycles) If $c, c' \in A^Q$, then $\gamma_c$ is a normalized 2-cocycle and $\gamma_{c+c'} = \gamma_c + \gamma_{c'}$.
2. (Preimages of the generator) Let $(E, j, \pi)$ be an extension of $Q$ by the $Q$-module $A$ and let $t \in E$ satisfy $\pi(t) = \sigma$. There is exactly one $c \in A$ with $t^n = j(c)$, and $c \in A^Q$. The function $s_t : Q \to E$ given by $s_t(\sigma^i) = t^i$ ($0 \le i \le n - 1$) is a section with $s_t(e) = e$, and its factor set is $\gamma_c$. Hence $[E] = [\gamma_c]$.
3. (Changing the preimage) In (2), the elements $t' \in E$ with $\pi(t') = \sigma$ are exactly the elements $j(a)t$ for $a \in A$, and $(j(a)t)^n = j(c + \operatorname{Nm}_Q(a))$.
4. (Second cohomology) The function $A^Q \to H^2(Q, A)$ sending $c$ to $[\gamma_c]$ is a surjective homomorphism with kernel $\operatorname{Nm}_Q(A)$. Hence the function
   $$
   A^Q / \operatorname{Nm}_Q(A) \to H^2(Q, A)
   $$
   sending $c + \operatorname{Nm}_Q(A)$ to $[\gamma_c]$ is an isomorphism. The class of an extension $(E, j, \pi)$ of $Q$ by the $Q$-module $A$ corresponds to the coset $c + \operatorname{Nm}_Q(A)$ of the $c$ in (2).
5. (In terms of extensions) If $c \in A^Q$, then there are an extension $(E, j, \pi)$ of $Q$ by the $Q$-module $A$ and $t \in E$ with $\pi(t) = \sigma$ and $t^n = j(c)$. For $c, c' \in A^Q$, two extensions obtained in this way are equivalent exactly when $c - c' \in \operatorname{Nm}_Q(A)$. The extension in (2) splits exactly when $c \in \operatorname{Nm}_Q(A)$.
6. (Trivial actions) If $A$ is a trivial $Q$-module, then $A^Q = A$ and $\operatorname{Nm}_Q(A) = nA = \{n \cdot a : a \in A\}$. Hence $H^2(Q, A) \cong A/nA$.
:::

## 직관

$A$ 위의 작용이 정해져 있으면 유한 순환군의 확대는 원소 하나로 다 정해집니다. $\sigma$ 위에 있는 $E$의 원소 $t$를 하나 잡으면 $E$의 원소는 $j(a)t^i$($0 \le i < n$)로 적히고, $t$를 $j(A)$의 원소와 바꾸는 규칙은 작용이 정합니다. 남는 정보는 $t^n$이 $A$의 어느 원소인가뿐입니다. 이 원소 $c$는 $t$와 교환되므로 불변원이어야 하고, $t$를 다르게 잡으면 노름만큼 달라집니다. 그래서 답이 $A^Q/\operatorname{Nm}_Q(A)$입니다.

$\gamma_c$는 받아올림의 모양을 하고 있습니다. $t^i$와 $t^k$를 곱할 때 지수의 합이 $n$ 이상이면 $t^n = j(c)$가 하나 떨어져 나옵니다. $A = \mathbb{Z}$, $c = 1$이고 $n \ge 2$이면 $n$진법의 받아올림 그대로입니다.

노름이 나오는 까닭은 $(j(a)t)^n$을 펴 보면 보입니다. $t$가 $a$들을 지나갈 때마다 $\sigma$가 한 번씩 작용하므로 $a$, $\sigma a$, $\dots$, $\sigma^{n-1}a$가 하나씩 모입니다.

## 증명

:::idea
$t^i$를 대표로 쓰면 인자계는 $i + k$가 $n$ 이상인지로만 정해진다. 2차 코호몰로지의 계산은 확대로 옮겨 한다. 모든 류는 확대의 류이고, 류가 $0$인 것은 $t^n = e$인 $t$를 잡을 수 있다는 것이다.
:::

:::hint
(1)에서는 $i + k + l$을 $n$으로 나눈 몫을 두 가지 순서로 센다.
:::

:::hint
(4)의 핵을 구하려면, 류가 $[\gamma_c]$이고 $t^n = j(c)$인 확대를 하나 만든 뒤 (3)으로 $t$를 고친다.
:::

:::proof
[[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)을 $\langle \sigma \rangle = Q$인 $\sigma$에 쓰면 $\operatorname{ord}(\sigma) = n$이다. [[order-of-an-element|원소의 위수]]의 (3)에 의해 $\sigma^i = \sigma^k$인 것은 정확히 $i \equiv k \pmod n$일 때이므로, $Q$의 원소는 $\sigma^i$($0 \le i \le n - 1$) 꼴로 한 가지로 적힌다. $\operatorname{Nm}_Q(a) = \sum_{i=0}^{n-1} \sigma^i a$는 불변원과 노름 사상의 (4)이다.

**(1)** $0 \le i, k \le n - 1$이면 $i + k = \varepsilon n + m$인 $\varepsilon \in \{0, 1\}$과 $0 \le m \le n - 1$이 하나씩 있고 $\gamma_c(\sigma^i, \sigma^k) = \varepsilon \cdot c$, $\sigma^{i+k} = \sigma^m$이다. $0 \le l \le n - 1$이고 $m + l = \varepsilon' n + m'$이면
$$
\begin{aligned}
&\gamma_c(\sigma^i, \sigma^k) + \gamma_c(\sigma^i\sigma^k, \sigma^l) \\
&\quad = (\varepsilon + \varepsilon') \cdot c
\end{aligned}
$$
이고 $i + k + l = (\varepsilon + \varepsilon')n + m'$이다. 따라서 $\varepsilon + \varepsilon'$은 $i + k + l$을 $n$으로 나눈 몫이다. $k + l$부터 나누어도 같은 까닭으로 $\gamma_c(\sigma^k, \sigma^l) + \gamma_c(\sigma^i, \sigma^k\sigma^l)$은 같은 몫과 $c$의 곱이다. $c \in A^Q$이므로 $\gamma_c$의 값은 불변원이고 $\sigma^i\gamma_c(\sigma^k, \sigma^l) = \gamma_c(\sigma^k, \sigma^l)$이다. 따라서 $\gamma_c$는 2-코사이클 조건을 만족한다. $i = 0$이나 $k = 0$이면 $i + k < n$이므로 $\gamma_c$는 정규화되어 있다. $\gamma_{c+c'} = \gamma_c + \gamma_{c'}$은 값을 견주면 된다.

**(2)** $\pi(t^n) = \sigma^n = e$이므로 $t^n = j(c)$인 $c \in A$가 정확히 하나 있다. 아벨군을 핵으로 갖는 확대의 (1)에 의해 $j(\sigma c) = t\,j(c)\,t^{-1} = t\,t^n\,t^{-1} = j(c)$이므로 $\sigma c = c$이고, 불변원과 노름 사상의 (4)에 의해 $c \in A^Q$이다. $\pi(t^i) = \sigma^i$이므로 $s_t$는 단면이고 $s_t(e) = t^0 = e$이다. $0 \le i, k \le n - 1$이라 하자. $i + k < n$이면 $s_t(\sigma^i)s_t(\sigma^k) = t^{i+k} = s_t(\sigma^{i+k})$이고, $i + k \ge n$이면
$$
\begin{aligned}
s_t(\sigma^i)s_t(\sigma^k) &= t^n\,t^{i+k-n} \\
&= j(c)\,s_t(\sigma^{i+k})
\end{aligned}
$$
이다. 따라서 인자계는 $\gamma_c$이고 $[E] = [\gamma_c]$이다.

**(3)** $\pi(t') = \sigma = \pi(t)$인 것은 정확히 $t't^{-1} \in \operatorname{Ker} \pi = j(A)$일 때이다. $m \ge 0$에 관한 귀납법으로 $(j(a)t)^m = j\bigl(\sum_{i=0}^{m-1} \sigma^i a\bigr)t^m$이다. $m = 0$이면 양변이 $e$이다. $m$에서 성립하면 $t^mj(a) = j(\sigma^m a)t^m$이므로
$$
\begin{aligned}
&(j(a)t)^m\,j(a)t \\
&\quad = j\Bigl(\sum_{i=0}^{m-1} \sigma^i a\Bigr)\,j(\sigma^m a)\,t^{m+1}
\end{aligned}
$$
이고 $m + 1$에서도 성립한다. $m = n$으로 두면 $(j(a)t)^n = j(\operatorname{Nm}_Q(a))\,j(c)$이다.

**(5)의 첫 문장** $c \in A^Q$라 하자. $n = 1$이면 $\sigma = e$이다. 아무 확대, 예컨대 $A \rtimes Q$를 잡고 $t = j(c)$로 두면 $\pi(t) = \sigma$, $t^1 = j(c)$이다. $n \ge 2$라 하자. [[extension-from-a-factor-set|인자계로 만든 확대]]의 (3)의 $(E(\gamma_c), j, \pi)$에는 인자계가 $\gamma_c$이고 $s(e) = e$인 단면 $s$가 있다. $t = s(\sigma)$로 두자. $0 \le i \le n - 2$이면 $s(\sigma^i)s(\sigma) = s(\sigma^{i+1})$이므로 $s(\sigma^{n-1}) = t^{n-1}$이고
$$
\begin{aligned}
t^n &= s(\sigma^{n-1})s(\sigma) \\
&= j(\gamma_c(\sigma^{n-1}, \sigma))\,s(e) = j(c)
\end{aligned}
$$
이다.

**(4)** (1)에 의해 $c$를 $[\gamma_c]$로 보내는 함수는 준동형이다. $\xi \in H^2(Q, A)$이면 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (2)에 의해 류가 $\xi$인 확대가 있고, $\pi$가 전사이므로 $\pi(t) = \sigma$인 $t$가 있다. (2)에 의해 $\xi = [\gamma_c]$인 $c \in A^Q$가 있다. 따라서 이 함수는 전사이다.

$c \in A^Q$라 하고, 방금 만든 확대 $(E, j, \pi)$와 $\pi(t) = \sigma$, $t^n = j(c)$인 $t$를 잡자. (2)에 의해 $[E] = [\gamma_c]$이다. $c = \operatorname{Nm}_Q(a)$이면 $t' = j(-a)t$는 (3)에 의해 $t'^n = j(c - \operatorname{Nm}_Q(a)) = j(0)$을 만족하고, $t'$에 (2)를 쓰면 $[\gamma_c] = [E] = [\gamma_0] = 0$이다. 거꾸로 $[\gamma_c] = 0$이면 2차 코호몰로지와 확대의 분류의 (3)에 의해 갈라짐 $s : Q \to E$가 있다. (3)에 의해 $s(\sigma) = j(a)t$인 $a \in A$가 있고
$$
\begin{aligned}
e &= s(\sigma^n) = (j(a)t)^n \\
&= j(c + \operatorname{Nm}_Q(a))
\end{aligned}
$$
이므로 $c = \operatorname{Nm}_Q(-a)$이다. 따라서 핵은 $\operatorname{Nm}_Q(A)$이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 적힌 함수는 동형사상이다. 끝 문장은 (2)의 $[E] = [\gamma_c]$이다.

**(5)의 나머지** 두 확대의 류는 (2)에 의해 $[\gamma_c]$와 $[\gamma_{c'}]$이므로, 2차 코호몰로지와 확대의 분류의 (1)과 (4)에 의해 동치인 것은 정확히 $c - c' \in \operatorname{Nm}_Q(A)$일 때이다. 갈라지는 것은 그 항목의 (3)에 의해 정확히 $[\gamma_c] = 0$일 때, 곧 $c \in \operatorname{Nm}_Q(A)$일 때이다.

**(6)** 작용이 자명하면 $A^Q = A$이고 불변원과 노름 사상의 (3)의 (iii)에 의해 $\operatorname{Nm}_Q(a) = n \cdot a$이다.
:::

## 예시와 반례

:::example[원소가 여덟인 두 군]
$Q = \{e, \sigma\}$가 $A = \mathbb{Z}_4$에 $\sigma a = -a$로 작용하면 $A^Q = \{[0], [2]\}$이고 $\operatorname{Nm}_Q(a) = a - a = 0$입니다. 따라서 $H^2(Q, A)$의 원소는 $2$개입니다. 두 류에 해당하는 군을 찾아봅시다. $x = j([1])$이라 하고 $t$를 (5)의 원소라 하면 $\operatorname{ord}(x) = 4$, $t \notin \langle x \rangle$, $txt^{-1} = x^{-1}$이고 군의 원소는 $8$개입니다.

- $c = [0]$이면 $t^2 = e$이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)에 의해 $D_4$와 동형입니다. 이 확대는 갈라집니다.
- $c = [2]$이면 $t^2 = x^2$이므로 [[quaternion-group|사원수군]]의 (8)에 의해 $Q_8$과 동형입니다. 이 확대는 갈라지지 않습니다.
:::

:::example[계수가 정수인 경우]
$Q$가 원소가 $n$개인 순환군이고 $\mathbb{Z}$에 자명하게 작용하면 (6)에 의해 $H^2(Q, \mathbb{Z}) \cong \mathbb{Z}/n\mathbb{Z}$입니다. $c = 1$의 확대에서는 $t^n = j(1)$이므로 $E$의 원소 $j(a)t^i = t^{an+i}$가 모두 $t$의 거듭제곱이고, $E$는 무한순환군입니다. $j(a) = na$인 $1 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_n \to 1$이 이것입니다.

$Q = \{e, \sigma\}$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하면 $A^Q = \{0\}$이므로 $H^2(Q, \mathbb{Z}) = \{0\}$입니다. 이때 $\pi(t) = \sigma$인 $t$는 모두 $t^2 = e$를 만족합니다.
:::

:::example[두 좌표를 맞바꾸는 작용]
$Q = \{e, \sigma\}$가 $A = \mathbb{Z}_2 \times \mathbb{Z}_2$에 $\sigma(a, b) = (b, a)$로 작용하면 $A^Q = \{(a, a) : a \in \mathbb{Z}_2\}$이고 $\operatorname{Nm}_Q(a, b) = (a + b, a + b)$입니다. $\operatorname{Nm}_Q(A) = A^Q$이므로 $H^2(Q, A) = \{0\}$이고 모든 확대가 갈라집니다. 가운데 군은 원소가 $8$개인 $A \rtimes Q$입니다. $x = (([1], [0]), \sigma)$, $y = (0, \sigma)$로 두면 $x^2 = (([1], [1]), e)$이므로 $\operatorname{ord}(x) = 4$이고, $y \notin \langle x \rangle$, $y^2 = e$, $yxy^{-1} = (([0], [1]), \sigma) = x^{-1}$입니다. 따라서 이 군도 $D_4$와 동형입니다.
:::

:::counterexample[순환군이 아니면 식이 맞지 않는다]
$Q = \mathbb{Z}_2 \times \mathbb{Z}_2$가 $A = \mathbb{Z}_2$에 자명하게 작용하면 $A^Q/\operatorname{Nm}_Q(A) = \mathbb{Z}_2/\{[0]\}$이고 원소가 $2$개입니다. 그러나 $H^2(Q, A)$의 원소는 $2$개보다 많습니다. $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $Q_8$은 모두 $Q$의 $A$에 의한 중심 확대의 가운데에 옵니다. 뒤의 둘에서는 각각 $\{([0], [0]), ([0], [2])\}$와 $\{e, a^2\}$을 핵으로 잡으면 됩니다. 두 몫군에서는 모든 원소의 제곱이 항등원이고 원소가 $4$개이기 때문입니다. 세 군은 둘씩 동형이 아니므로 세 확대는 둘씩 동치가 아니고, 류가 적어도 $3$개 있습니다.
:::

## 확인 질문

:::check[(4)의 동형사상은 생성원을 바꾸면 어떻게 되는가?]
$\sigma' = \sigma^m$도 생성원이라 합시다. $\pi(t) = \sigma$이고 $t^n = j(c)$이면 $\pi(t^m) = \sigma'$이고 $(t^m)^n = (t^n)^m = j(m \cdot c)$입니다. 같은 확대에 대응하는 원소가 $c + \operatorname{Nm}_Q(A)$에서 $m \cdot c + \operatorname{Nm}_Q(A)$로 바뀝니다. 군은 같지만 동형사상은 생성원을 정해야 정해집니다.
:::

:::check[$n = 1$이면 (4)는 무엇을 말하는가?]
$A^Q = A$이고 $\operatorname{Nm}_Q(a) = a$이므로 몫은 원소가 하나이고 $H^2(Q, A) = \{0\}$입니다. 이때 $i + k \ge 1$인 경우가 없으므로 $\gamma_c$는 $c$에 상관없이 $0$입니다.
:::
