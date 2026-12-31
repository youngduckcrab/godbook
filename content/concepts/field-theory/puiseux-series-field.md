---
title: 퓌죄 급수체
title_en: Field of Puiseux Series
aliases: [퓌죄 급수, 퓌죄 급수의 체, 분수 지수 급수, Puiseux series, field of Puiseux series, fractional power series]
kind: definition
field: field-theory
msc: ["12J25", "13F25"]
level: undergrad
summary: 지수가 유리수이고 분모가 한 수로 묶이며 아래로 유계인 형식적 급수를 퓌죄 급수라 한다. 퓌죄 급수 전체가 표수가 0 인 체이고, 가장 작은 지수를 주는 함수가 값군이 ℚ 인 값매김임을 증명한다.
requires: [valuation-on-a-field, field, ring, subring, subfield, ring-homomorphism, characteristic-of-a-ring, complex-field, rational-numbers-field, well-ordering-principle, sum-over-a-finite-set-in-an-abelian-group, formal-power-series, invertible-formal-power-series]
sources:
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "2절 Tropical varieties, Example 2.1 (2) (p.4)"
    checked: original
    note: "출처는 퓌죄 급수체를 로랑 급수체의 합집합으로 소개하고 값매김을 가장 낮은 지수로 정한다. 체가 된다는 것은 증명하지 않는다. 기호 ℂ{{t}}는 출처의 것이다."
  - ref: markwig-generalised-puiseux-series
    loc: "첫머리의 ℂ{{t}}의 소개 (p.1), Definition 1 (c) (p.3), Definition 3 (p.4), Remark 4 (pp.4–5)"
    checked: original
    note: "출처는 실수 지수를 허락하고 지수의 집합이 유한하거나 무한대로 가는 증가 수열인 더 큰 체를 다룬다. 급수를 받침이 제한된 함수로 정하고 합과 곱을 함수로 적는 방식은 출처를 따르되, 정의역을 ℚ 로 하고 분모가 한 수로 묶이는 것만 허락했다. 합과 곱이 다시 그런 급수이고 체를 이룬다는 것을 출처는 분명하다고만 적으며, 이 항목은 체의 공리를 형식적 멱급수환으로 옮겨 증명한다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.2절 Tropical curves via varieties over the field of Puiseux series (p.3)"
    checked: original
    note: "출처는 지수의 집합이 아래로 유계이고 분모가 유한 개인 급수로 퓌죄 급수를 정하고, 가장 작은 지수를 값매김이라 한다. 이 항목의 정의와 같은 조건이다. 체라는 것은 증명 없이 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
체 $\mathbb{C}$는 [[complex-field|복소수체]], 유리수는 [[rational-numbers-field|유리수체]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군에서 유한집합 위의 합]]의 것이고, 형식적 멱급수환 $\mathbb{C}[[X]]$와 $\operatorname{coef}_k$는 [[formal-power-series|형식적 멱급수환]]의 것이다.

**퓌죄 급수.** 함수 $f : \mathbb{Q} \to \mathbb{C}$의 **받침**을 $\operatorname{supp} f = \{q \in \mathbb{Q} : f(q) \ne 0\}$으로 쓴다. $f$가 **퓌죄 급수**(Puiseux series)인 것은 정확히 자연수 $N$과 정수 $M$이 있어
$$
\operatorname{supp} f \subseteq \bigl\{\tfrac{k}{N} : k \in \mathbb{Z},\ k \ge M\bigr\}
$$
일 때이다. 퓌죄 급수 전체의 집합을 $\mathbb{C}\{\{t\}\}$로 쓰고, 자연수 $N$을 고정하고 $M$만 움직여 얻는 퓌죄 급수 전체의 집합을 $\mathbb{C}((t^{1/N}))$로 쓴다. $q \in \mathbb{Q}$에 대하여 $q$에서 값이 $1$이고 다른 곳에서 $0$인 함수를 $t^q$로 쓴다. $f$를 $\sum_{q} f(q)t^q$으로도 쓰는데, 이것은 무한히 많은 항의 합이 아니라 $f$의 이름이다.

**합과 곱.** $f, g \in \mathbb{C}\{\{t\}\}$이고 $q \in \mathbb{Q}$일 때
$$
\begin{aligned}
(f + g)(q) &= f(q) + g(q), \\
(fg)(q) &= \sum_{p \in S_q} f(p)\,g(q - p)
\end{aligned}
$$
로 정한다. 여기서 $S_q = \{p \in \operatorname{supp} f : q - p \in \operatorname{supp} g\}$이고, 아래 (1)에 의해 유한집합이다.

다음이 성립한다.

1. (가환환) $S_q$는 유한집합이고 $f + g$, $fg$는 퓌죄 급수이다. $\mathbb{C}\{\{t\}\}$는 단위원 $t^0$을 갖는 가환환이다. $(t^rf)(q) = f(q - r)$이고 $t^rt^s = t^{r+s}$이다($r, s \in \mathbb{Q}$). $c \in \mathbb{C}$에 $0$에서 값이 $c$이고 다른 곳에서 $0$인 함수를 대응시키는 것은 $1$을 $1$로 보내는 단사 [[ring-homomorphism|환 준동형]]이다. 이후 $\mathbb{C}\{\{t\}\}$의 원소가 올 자리에 쓴 $c \in \mathbb{C}$는 이 함수를 뜻한다. $(cf)(q) = cf(q)$이다.
2. (멱급수에서) $N$이 자연수일 때 $u \in \mathbb{C}[[X]]$에 대하여, $k \ge 0$인 정수 $k$에서 $\frac{k}{N}$의 값이 $\operatorname{coef}_k(u)$이고 그 밖의 유리수에서 $0$인 함수를 $u(t^{1/N})$으로 쓰자. $u$에 $u(t^{1/N})$을 대응시키는 함수 $\mathbb{C}[[X]] \to \mathbb{C}\{\{t\}\}$는 $1$을 $1$로 보내는 단사 환 준동형이고, 그 상은 받침이 $\{\frac{k}{N} : k \in \mathbb{Z},\ k \ge 0\}$에 포함되는 퓌죄 급수 전체이다. $X$는 $t^{1/N}$으로 간다.
3. (값매김) $f \ne 0$이면 $\operatorname{supp} f$에 최소 원소가 있다. 이것을 $\operatorname{val}(f)$로 쓴다. $f, g \ne 0$이면 $fg \ne 0$이고
   $$
   \operatorname{val}(fg) = \operatorname{val}(f) + \operatorname{val}(g)
   $$
   이며, $fg$의 $\operatorname{val}(fg)$에서의 값은 $f(\operatorname{val} f)\,g(\operatorname{val} g)$이다. $f + g \ne 0$이면 $\operatorname{val}(f + g) \ge \min\{\operatorname{val}(f), \operatorname{val}(g)\}$이다.
4. (체) $\mathbb{C}\{\{t\}\}$는 [[characteristic-of-a-ring|표수]]가 $0$인 체이고, $\operatorname{val}$은 값군이 $\mathbb{Q}$인 [[valuation-on-a-field|값매김]]이다.
5. (분모를 고정한 부분체) $\mathbb{C}((t^{1/N}))$은 $\mathbb{C}\{\{t\}\}$의 [[subfield|부분체]]이고, $0$이 아닌 그 원소의 값매김은 $\frac{1}{N}\mathbb{Z} = \{\frac{k}{N} : k \in \mathbb{Z}\}$에 속한다. $N$이 $N'$을 나누면 $\mathbb{C}((t^{1/N})) \subseteq \mathbb{C}((t^{1/N'}))$이다. 유한개의 퓌죄 급수에는 그것들을 모두 원소로 갖는 $\mathbb{C}((t^{1/N}))$이 있다.
6. ($0$에서의 값) $O = \{0\} \cup \{f \ne 0 : \operatorname{val}(f) \ge 0\}$은 $1$을 원소로 갖는 $\mathbb{C}\{\{t\}\}$의 부분환이다. $f$에 $f(0)$을 대응시키는 함수 $O \to \mathbb{C}$는 $1$을 $1$로 보내는 전사 환 준동형이고, 그 핵은 $\{0\} \cup \{f \ne 0 : \operatorname{val}(f) > 0\}$이다.
:::

:::english
$\mathbb{C}$ is the field of complex numbers. Sums over finite sets, the ring $\mathbb{C}[[X]]$ of formal power series and its coefficients $\operatorname{coef}_k$ have their usual meaning.

**Puiseux series.** For a function $f : \mathbb{Q} \to \mathbb{C}$ write $\operatorname{supp} f = \{q \in \mathbb{Q} : f(q) \ne 0\}$ for its **support**. The function $f$ is a **Puiseux series** if and only if there are a natural number $N$ and an integer $M$ with $\operatorname{supp} f \subseteq \{\frac{k}{N} : k \in \mathbb{Z},\ k \ge M\}$. The set of all Puiseux series is denoted by $\mathbb{C}\{\{t\}\}$, and the set of those obtained with a fixed $N$ and varying $M$ by $\mathbb{C}((t^{1/N}))$. For $q \in \mathbb{Q}$ let $t^q$ be the function with value $1$ at $q$ and $0$ elsewhere. We also write $\sum_q f(q)t^q$ for $f$; this is a name for $f$, not a sum of infinitely many terms.

**Sum and product.** For $f, g \in \mathbb{C}\{\{t\}\}$ and $q \in \mathbb{Q}$ put $(f + g)(q) = f(q) + g(q)$ and $(fg)(q) = \sum_{p \in S_q} f(p)\,g(q - p)$, where $S_q = \{p \in \operatorname{supp} f : q - p \in \operatorname{supp} g\}$, a finite set by (1).

The following hold.

1. (Commutative ring) $S_q$ is finite, and $f + g$, $fg$ are Puiseux series. $\mathbb{C}\{\{t\}\}$ is a commutative ring with identity $t^0$. We have $(t^rf)(q) = f(q - r)$ and $t^rt^s = t^{r+s}$ for $r, s \in \mathbb{Q}$. Assigning to $c \in \mathbb{C}$ the function with value $c$ at $0$ and $0$ elsewhere is an injective ring homomorphism sending $1$ to $1$. From now on $c \in \mathbb{C}$ written in place of an element of $\mathbb{C}\{\{t\}\}$ means this function. We have $(cf)(q) = cf(q)$.
2. (From power series) Let $N$ be a natural number. For $u \in \mathbb{C}[[X]]$ let $u(t^{1/N})$ be the function with value $\operatorname{coef}_k(u)$ at $\frac{k}{N}$ for integers $k \ge 0$ and $0$ at all other rationals. The map $\mathbb{C}[[X]] \to \mathbb{C}\{\{t\}\}$ assigning $u(t^{1/N})$ to $u$ is an injective ring homomorphism sending $1$ to $1$, and its image is the set of Puiseux series with support in $\{\frac{k}{N} : k \in \mathbb{Z},\ k \ge 0\}$. It sends $X$ to $t^{1/N}$.
3. (Valuation) If $f \ne 0$, then $\operatorname{supp} f$ has a least element, denoted by $\operatorname{val}(f)$. If $f, g \ne 0$, then $fg \ne 0$ and $\operatorname{val}(fg) = \operatorname{val}(f) + \operatorname{val}(g)$, and the value of $fg$ at $\operatorname{val}(fg)$ is $f(\operatorname{val} f)\,g(\operatorname{val} g)$. If $f + g \ne 0$, then $\operatorname{val}(f + g) \ge \min\{\operatorname{val}(f), \operatorname{val}(g)\}$.
4. (Field) $\mathbb{C}\{\{t\}\}$ is a field of characteristic $0$, and $\operatorname{val}$ is a valuation on it with value group $\mathbb{Q}$.
5. (Subfields with fixed denominator) $\mathbb{C}((t^{1/N}))$ is a subfield of $\mathbb{C}\{\{t\}\}$, and the valuation of each of its nonzero elements lies in $\frac{1}{N}\mathbb{Z} = \{\frac{k}{N} : k \in \mathbb{Z}\}$. If $N$ divides $N'$, then $\mathbb{C}((t^{1/N})) \subseteq \mathbb{C}((t^{1/N'}))$. Any finitely many Puiseux series lie together in some $\mathbb{C}((t^{1/N}))$.
6. (Value at $0$) $O = \{0\} \cup \{f \ne 0 : \operatorname{val}(f) \ge 0\}$ is a subring of $\mathbb{C}\{\{t\}\}$ containing $1$. The function $O \to \mathbb{C}$ assigning $f(0)$ to $f$ is a surjective ring homomorphism sending $1$ to $1$, with kernel $\{0\} \cup \{f \ne 0 : \operatorname{val}(f) > 0\}$.
:::

## 직관

형식적 멱급수 $a_0 + a_1t + a_2t^2 + \cdots$는 더하고 곱할 수 있지만 $t$로 나눌 수 없습니다. 음의 지수를 유한개 허락하면 나눗셈이 되고, 그것이 $\mathbb{C}((t))$입니다. 그런데 여기에도 $t$의 제곱근은 없습니다. $\sqrt{t}$, $\sqrt[3]{t}$를 모두 쓰려면 분수 지수를 허락해야 합니다. 퓌죄 급수는 그렇게 지수를 늘린 급수입니다.

지수를 아무 유리수나 허락하지 않고 분모를 한 수로 묶는 까닭은 계산이 유한해야 하기 때문입니다. 눈금이 $\frac{1}{N}$인 자를 하나 정하면 급수 하나는 그 자의 눈금 위에만 있고, 왼쪽 끝이 있습니다. 두 급수를 곱할 때는 두 자의 눈금을 함께 갖는 더 촘촘한 자로 옮기면 됩니다. 그 자의 눈금을 $0, 1, 2, \dots$로 다시 세고 왼쪽 끝을 $0$에 맞추면 보통의 형식적 멱급수가 됩니다. 이 항목의 증명은 모두 이렇게 옮겨서 합니다.

값매김은 급수의 첫 지수입니다. $t$를 아주 작은 양수라고 생각하면 급수의 크기는 첫 항이 정하고, 지수가 클수록 작습니다. 다만 여기서 $t$는 수가 아니고 급수의 수렴도 묻지 않습니다.

## 성질의 증명

:::idea
눈금 $\frac{1}{N}$과 왼쪽 끝을 맞추면 퓌죄 급수는 $t^r$과 $u(t^{1/N})$의 곱이다. 환의 법칙과 역원은 $\mathbb{C}[[X]]$의 것을 옮긴다.
:::

:::proof
**(1)의 앞부분.** $f, g \in \mathbb{C}\{\{t\}\}$의 받침이 각각 $N_1, M_1$과 $N_2, M_2$로 조건을 만족하면 $N = N_1N_2$이고 $M$이 $M_1N_2$와 $M_2N_1$ 이하인 정수일 때 두 받침이 모두 $L = \{\frac{k}{N} : k \in \mathbb{Z},\ k \ge M\}$에 포함된다. 같은 방법으로 유한개의 퓌죄 급수의 받침을 이런 집합 하나에 담을 수 있다. 이것이 (5)의 마지막 말이다. $p \in S_q$이면 $p = \frac{k}{N}$, $k \ge M$이고 $q - p \ge \frac{M}{N}$이므로 $k \le Nq - M$이다. 이런 정수 $k$는 유한개이므로 $S_q$는 유한집합이다. $f + g$의 받침은 $L$에 포함된다. $(fg)(q) \ne 0$이면 $S_q \ne \emptyset$이므로 $q$는 $L$의 두 원소의 합이고, $fg$의 받침은 $\{\frac{k}{N} : k \ge 2M\}$에 포함된다. 따라서 $f + g$와 $fg$는 퓌죄 급수이다. 이 논증은 $f, g \in \mathbb{C}((t^{1/N}))$이면 $f + g, fg \in \mathbb{C}((t^{1/N}))$이라는 것도 보인다.

$S_q$를 포함하는 $\operatorname{supp} f$의 유한 부분집합이나, $\mathbb{Q}$의 유한 부분집합으로 바꾸어 더해도 늘어난 항이 $0$이므로 값이 같다. 이것을 (가)라 하자.

**단항식 곱하기.** $\operatorname{supp} t^r = \{r\}$이므로 곱의 정의에서 $(t^rf)(q) = f(q - r)$이고, 특히 $t^rt^s = t^{r+s}$이다. 또 $r, s \in \mathbb{Q}$이면
$$
(t^rf)(t^sg) = t^{r+s}(fg)
$$
이다. 왼쪽의 $q$에서의 값은 $f(p - r)\,g(q - p - s)$를 $p$에 걸쳐 더한 것이고, $p' = p - r$로 첨자를 옮기면 $f(p')\,g(q - r - s - p')$의 합, 곧 $(fg)(q - r - s)$이기 때문이다. 이 식을 (나)라 하자.

**(2)** 적은 대응을 $\Phi$라 하자. $\Phi(u)$는 퓌죄 급수이고, 받침이 $\{\frac{k}{N} : k \ge 0\}$에 포함되는 퓌죄 급수 $f$는 $\operatorname{coef}_k(u) = f(\frac{k}{N})$인 $u$ 하나의 상이다. $\Phi(u + w) = \Phi(u) + \Phi(w)$이다. $q = \frac{n}{N}$, $n \ge 0$이면 (가)에 의해
$$
\begin{aligned}
&(\Phi(u)\Phi(w))(q) \\
&\quad = \sum_{k=0}^{n} \Phi(u)\bigl(\tfrac{k}{N}\bigr)\,\Phi(w)\bigl(\tfrac{n-k}{N}\bigr) \\
&\quad = \sum_{k=0}^{n} \operatorname{coef}_k(u)\operatorname{coef}_{n-k}(w)
\end{aligned}
$$
이고, 이것은 $\operatorname{coef}_n(uw)$이다. 다른 $q$에서는 $S_q = \emptyset$이므로 값이 $0$이다. 따라서 $\Phi(uw) = \Phi(u)\Phi(w)$이다. $\Phi(1) = t^0$이고 $\Phi(X) = t^{1/N}$이다.

**(1)의 뒷부분.** 값마다 더하므로 $\mathbb{C}\{\{t\}\}$는 덧셈으로 아벨군이다. $f, g, h \in \mathbb{C}\{\{t\}\}$라 하고, 세 받침이 모두 $\{\frac{k}{N} : k \ge M\}$에 포함되게 $N$, $M$을 잡아 $r = \frac{M}{N}$이라 하자. $t^{-r}f$의 받침은 $\{\frac{k}{N} : k \ge 0\}$에 포함되므로 (2)에 의해 $f = t^r\Phi(u)$인 $u \in \mathbb{C}[[X]]$가 있다. 같은 $r$로 $g = t^r\Phi(v)$, $h = t^r\Phi(w)$이다. (나)와 (2)에 의해
$$
\begin{aligned}
(fg)h &= t^{3r}\Phi((uv)w), \\
f(gh) &= t^{3r}\Phi(u(vw)), \\
fg &= t^{2r}\Phi(uv), \\
gf &= t^{2r}\Phi(vu), \\
f(g + h) &= t^{2r}\Phi(u(v + w)), \\
fg + fh &= t^{2r}\Phi(uv + uw)
\end{aligned}
$$
이다. 셋째와 다섯째에서 $t^r\Phi(v) + t^r\Phi(w) = t^r\Phi(v + w)$를 썼고, 이것은 $(t^rf)(q) = f(q - r)$에서 나온다. $\mathbb{C}[[X]]$가 가환환이므로 결합법칙, 교환법칙, 분배법칙이 성립한다. $(t^0f)(q) = f(q)$이므로 $t^0$은 단위원이고, 영함수와 다르다. 상수를 보내는 함수를 $\gamma$라 하면 $\gamma(c) = \Phi(c)$이므로 단사 환 준동형이고, $(\gamma(c)f)(q) = c f(q)$는 곱의 정의이다.

**(3)** $f \ne 0$의 받침이 $\{\frac{k}{N} : k \ge M\}$에 포함되면, $\frac{k}{N} \in \operatorname{supp} f$인 정수 $k$의 집합은 공집합이 아니고 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (가)에 의해 최소 원소를 갖는다. 따라서 $\operatorname{supp} f$에 최소 원소가 있다. $a = \operatorname{val}(f)$, $b = \operatorname{val}(g)$라 하자. $p \in S_q$이면 $p \ge a$, $q - p \ge b$이므로 $q \ge a + b$이고, $q = a + b$이면 $p = a$뿐이다. 따라서 $q < a + b$에서 $(fg)(q) = 0$이고 $(fg)(a + b) = f(a)g(b) \ne 0$이다. $f + g \ne 0$이면 $\operatorname{supp}(f + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$이므로 마지막 부등식이 나온다.

**(4)** $f \ne 0$이고 $f \in \mathbb{C}((t^{1/N}))$이며 $a = \operatorname{val}(f)$, $c = f(a)$라 하자. $g = c^{-1}t^{-a}f$는 $g(0) = 1$이고, $a$가 $\frac{1}{N}$의 정수배이므로 받침이 $\{\frac{k}{N} : k \ge 0\}$에 포함된다. (2)에 의해 $g = \Phi(u)$이고 $\operatorname{coef}_0(u) = 1$이다. [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 $uv = 1$인 $v \in \mathbb{C}[[X]]$가 있고, $f = c\,t^ag$이므로 $c^{-1}t^{-a}\Phi(v)$는 $f$의 역원이다. 따라서 $\mathbb{C}\{\{t\}\}$는 체이다. (1)의 단사 준동형 $\mathbb{C} \to \mathbb{C}\{\{t\}\}$가 있으므로 환의 표수의 (5)의 (ii)에 의해 표수는 $\mathbb{C}$의 표수와 같다. $\mathbb{C}$의 표수가 $0$인 것은 자연수 $n$에서 $n \cdot 1 = n \ne 0$이기 때문이다. (3)에 의해 $\operatorname{val}$은 값매김이고, $\operatorname{val}(t^q) = q$이므로 값군은 $\mathbb{Q}$이다.

**(5)** 합과 곱에 닫혀 있는 것은 (1)의 앞부분에서 보였다. $-f$의 받침은 $f$의 것과 같고 $t^0 \in \mathbb{C}((t^{1/N}))$이며, (4)에서 구한 $f$의 역원 $c^{-1}t^{-a}\Phi(v)$의 받침은 $\frac{1}{N}\mathbb{Z}$에 포함되고 아래로 유계이다. 따라서 부분체이다. 값매김은 받침의 원소이다. $N' = Nd$이면 $\frac{k}{N} = \frac{kd}{N'}$이다.

**(6)** (3)에 의해 $O$는 차와 곱에 닫혀 있고 $\operatorname{val}(1) = 0$이므로 $1 \in O$이다. $f, g \in O$이면 $S_0$의 원소 $p$는 $p \ge 0$, $-p \ge 0$을 만족하므로 $0$뿐이고 $(fg)(0) = f(0)g(0)$이다. 합은 값마다의 합이고, 상수 $c$의 $0$에서의 값은 $c$이므로 전사이다. $f \in O$, $f \ne 0$에서 $f(0) = 0$인 것은 정확히 $\operatorname{val}(f) > 0$일 때이다.
:::

## 예시와 반례

:::example[역원의 처음 몇 항]
$f = 2t^{1/2} - 2t$의 값매김은 $\frac{1}{2}$이고 $f = 2t^{1/2}(1 - t^{1/2})$입니다. $1 - X$의 역원이 $1 + X + X^2 + \cdots$이므로
$$
\begin{aligned}
f^{-1} &= \tfrac{1}{2}t^{-1/2}\bigl(1 + t^{1/2} + t + \cdots\bigr) \\
&= \tfrac{1}{2}t^{-1/2} + \tfrac{1}{2} + \tfrac{1}{2}t^{1/2} + \cdots
\end{aligned}
$$
입니다. $\operatorname{val}(f^{-1}) = -\frac{1}{2}$이고 음의 지수는 하나뿐입니다.
:::

:::example[분모가 다른 두 급수의 곱]
$f = t^{1/2} + t$와 $g = t^{1/3} - t^{2/3}$은 $N = 6$인 $\mathbb{C}((t^{1/6}))$에 함께 있습니다. 곱은 $t^{5/6} - t^{7/6} + t^{4/3} - t^{5/3}$이고, 값매김 $\frac{5}{6}$은 $\frac{1}{2} + \frac{1}{3}$입니다.
:::

:::counterexample[분모가 묶이지 않는 지수]
$n \ge 1$인 모든 정수 $n$에서 $n + \frac{1}{n}$의 값이 $1$이고 다른 유리수에서 $0$인 함수는 퓌죄 급수가 아닙니다. 받침은 아래로 유계이고 최소 원소도 있지만, $\frac{1}{n}$이 모두 $\frac{1}{N}$의 정수배인 자연수 $N$은 없습니다. $n = N + 1$이면 $\frac{N}{N + 1}$이 정수가 아니기 때문입니다.
:::

:::counterexample[아래로 유계가 아닌 받침]
모든 정수에서 값이 $1$이고 다른 유리수에서 $0$인 함수 $e$도 퓌죄 급수가 아닙니다. 이 함수를 허락하면 곱 $e \cdot e$의 $0$에서의 값에 $0$이 아닌 항이 무한히 많이 나타나서 유한 합으로 정할 수 없습니다.
:::

## 확인 질문

:::check[1 + t 의 제곱근이 퓌죄 급수에 있다면 그 값매김은 얼마일까요? t 의 제곱근은 어떨까요?]
$g^2 = 1 + t$이면 $2\operatorname{val}(g) = 0$이므로 $\operatorname{val}(g) = 0$입니다. $g^2 = t$이면 $2\operatorname{val}(g) = 1$이므로 $\operatorname{val}(g) = \frac{1}{2}$이고, $t^{1/2}$이 그런 원소입니다.
:::

:::check[f 의 값매김이 0 보다 크면 1 + f 의 값매김은?]
$0$입니다. $\operatorname{val}(1) = 0 < \operatorname{val}(f)$이므로 값매김이 다른 두 원소의 합이고, 작은 쪽의 값을 갖습니다.
:::
