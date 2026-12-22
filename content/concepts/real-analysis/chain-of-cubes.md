---
title: 입방체 사슬
title_en: Chain of Cubes
aliases: [k-입방체 사슬, 특이 사슬, 빈 사슬, 적분이 같은 사슬, singular chain, cubical chain, k-chain]
kind: definition
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "k-입방체 몇 개에 실수 계수를 붙여 늘어놓은 유한 열을 k-입방체 사슬이라 하고, 그 위의 적분을 계수를 곱한 적분의 합으로 정한다. 두 사슬의 적분이 같다는 관계를 정하고, 이 관계가 합과 실수배와 합성에 맞는다는 것, 계수를 모으거나 퇴화한 입방체를 빼도 된다는 것을 증명한다."
requires: [set, subset, set-operations, function, function-composition, image-and-preimage, injective-surjective-bijective, equivalence-relation, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, finite-sum-of-reals, metric-space-examples, open-set-in-metric-space, open-ball, continuous-map, continuity-in-metric-spaces, compact-space, distance-to-a-set, euclidean-metric-on-rn, continuity-of-maps-into-rn, heine-borel-in-rn, continuously-differentiable-map, k-times-continuously-differentiable, inner-and-outer-approximation-by-boxes, chain-of-curves, alternating-form, basis-of-alternating-forms, differential-form, pullback-of-a-form, cube-in-rn, integral-of-a-form-over-a-cube]
proof: full
sources:
  - ref: hulak-stokes-singular-cubes
    loc: "2.5절 Chain-Level Extension, Definition 2.9 (p.8), Remark 2.11 (p.9)"
    checked: original
    note: "Definition 2.9 는 매끄러운 특이 n-사슬을 정수 계수의 형식적 일차결합, 곧 유한 받침 함수로 정한다. 이 항목은 계수가 실수인 유한 열로 정하므로 같은 입방체가 여러 번 나올 수 있고, 두 방식의 차이는 (4)의 (i)이 메운다. Remark 2.11 이 적는 합과 정수배에 대한 적분의 등식이 (1)의 (ii)의 둘째와 셋째 등식이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Boundaries 절, tex/diffgeo/stokes.tex:306–315"
    checked: original
    note: "k-chain 을 k-cell 의 실수 계수 형식적 일차결합으로, 그 적분을 계수를 곱한 적분의 합으로 정한다. 0-chain 이 무게가 붙은 점들이라는 설명이 315행에 있고, 확인 질문 '0-입방체 사슬 위의 적분은 무엇인가?'와 같은 내용이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $r$은 $0$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $k$-입방체와 그 상, $\psi \circ c$는 [[cube-in-rn|k-입방체]]의 것이고($k = 0$이면 $c$는 점 $p$이고 $\psi \circ c$는 점 $\psi(p)$이다), 연속인 $k$-형식은 [[differential-form|미분형식]], $\int_c \omega$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 것이다.

**입방체 사슬.** $i \in \{1, \dots, r\}$마다 실수 $m_i$와 $\mathbb{R}^n$의 $k$-입방체 $c_i$가 정해져 있을 때, $i$를 순서쌍 $(m_i, c_i)$로 보내는 $\{1, \dots, r\}$ 위의 함수를 $\mathbb{R}^n$의 **$k$-입방체 사슬**(chain of $k$-cubes)이라 하고
$$
m_1c_1 + \cdots + m_rc_r
$$
로 쓴다. $m_i$를 $c_i$의 **계수**라 한다. $c_i$들의 정의역은 서로 달라도 되고, 같은 입방체가 여러 번 나와도 되며, 계수가 $0$이어도 된다. 이 식의 $+$는 입방체의 값을 더하라는 뜻이 아니다. $r = 0$인 사슬을 **빈 사슬**이라 한다. 입방체 $c$ 하나를 사슬로 쓰면 $1c$를 뜻한다.

사슬 $A = m_1c_1 + \cdots + m_rc_r$의 **상**은 $c_1, \dots, c_r$의 상의 합집합이고, 빈 사슬의 상은 $\emptyset$이다. $A$의 상이 $S \subseteq \mathbb{R}^n$의 부분집합이면 $A$를 $S$ 안의 사슬이라 한다. $c_1, \dots, c_r$이 모두 $q$번 연속미분가능하면($q$는 자연수) $A$를 $q$번 연속미분가능한 사슬이라 한다.

**연산.** $B = m'_1c'_1 + \cdots + m'_sc'_s$도 $\mathbb{R}^n$의 $k$-입방체 사슬이고 $m$이 실수라 하자. **합** $A + B$는 $A$ 뒤에 $B$를 늘어놓은 사슬
$$
\begin{aligned}
&m_1c_1 + \cdots + m_rc_r \\
&\quad + m'_1c'_1 + \cdots + m'_sc'_s
\end{aligned}
$$
이고, **실수배** $mA$는 계수마다 $m$을 곱한 사슬 $(mm_1)c_1 + \cdots + (mm_r)c_r$이다. $A + (-1)B$를 $A - B$로, $(-1)A$를 $-A$로 쓴다. 사슬 $B_1, \dots, B_r$과 실수 $m_1, \dots, m_r$에 대하여 $m_1B_1 + \cdots + m_rB_r$은 $m_1B_1, \dots, m_rB_r$을 이 순서로 모두 늘어놓은 사슬이고, $r = 0$이면 빈 사슬이다. $W$가 $A$의 상을 포함하는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 $\psi : W \to \mathbb{R}^l$이 연속미분가능하면($l$은 자연수) $\psi \circ A = m_1(\psi \circ c_1) + \cdots + m_r(\psi \circ c_r)$로 쓴다.

**사슬 위의 적분.** $\omega$가 $A$의 상을 포함하는 열린집합 $U$ 위의 연속인 $k$-형식이면
$$
\int_A \omega = \sum_{i=1}^{r} m_i \int_{c_i} \omega
$$
로 정한다. $r = 0$이면 $\int_A \omega = 0$이다.

**적분이 같다.** $\mathbb{R}^n$의 두 $k$-입방체 사슬 $A$, $B$가 $\mathbb{R}^n$ 전체 위의 모든 연속인 $k$-형식 $\omega$에서 $\int_A \omega = \int_B \omega$를 만족할 때 $A$와 $B$의 **적분이 같다**고 한다. 이것은 두 사슬이 열로서 같다는 것보다 약한 말이고, 이 관계에는 기호를 두지 않는다.

다음이 성립한다. $A$, $B$, $A'$, $B'$은 $\mathbb{R}^n$의 $k$-입방체 사슬이다.

1. (상과 적분)
   - (i) $A$의 상은 $\mathbb{R}^n$의 콤팩트 부분집합이다. $A + B$의 상은 $A$의 상과 $B$의 상의 합집합이고, $mA$의 상은 $A$의 상이다.
   - (ii) $\omega$, $\omega'$이 $A$와 $B$의 상을 포함하는 열린집합 위의 연속인 $k$-형식이고 $a$, $a'$, $m$이 실수이면
     $$
     \begin{gathered}
     \begin{aligned}
     &\int_A (a\,\omega + a'\omega') \\
     &\quad = a\int_A \omega + a'\int_A \omega',
     \end{aligned} \\
     \int_{A + B} \omega = \int_A \omega + \int_B \omega, \\
     \int_{mA} \omega = m\int_A \omega
     \end{gathered}
     $$
     이다. $m_1B_1 + \cdots + m_rB_r$ 위의 적분은 $\sum_{i=1}^{r} m_i\int_{B_i} \omega$이다.
   - (iii) $\omega$와 $\omega'$이 $A$의 상을 포함하는 두 열린집합 위의 연속인 $k$-형식이고 $A$의 상의 모든 점에서 값이 같으면 $\int_A \omega = \int_A \omega'$이다.
2. (뒤에 합성) $W$가 $A$의 상을 포함하는 열린집합이고 $\psi : W \to \mathbb{R}^l$이 연속미분가능하며 $\eta$가 $\psi(W)$를 포함하는 $\mathbb{R}^l$의 열린집합 위의 연속인 $k$-형식이면 $\int_{\psi \circ A} \eta = \int_A \psi^*\eta$이다. $W$가 $B$의 상도 포함하면 $\psi \circ (A + B) = \psi \circ A + \psi \circ B$이고, $\psi \circ (mA) = m(\psi \circ A)$이다.
3. (적분이 같다는 관계)
   - (i) 적분이 같다는 것은 $\mathbb{R}^n$의 $k$-입방체 사슬 사이의 [[equivalence-relation|동치관계]]이다.
   - (ii) $A$와 $A'$의 적분이 같고 $B$와 $B'$의 적분이 같으며 $m$이 실수이면, $A + B$와 $A' + B'$의 적분이 같고 $mA$와 $mA'$의 적분이 같다.
4. (사슬 정리하기) 아래의 등식은 두 사슬의 상을 포함하는 아무 열린집합 위의 연속인 $k$-형식 $\omega$에서도 성립한다.
   - (i) (계수 모으기) 사슬 $A = m_1c_1 + \cdots + m_rc_r$과 $k$-입방체 $c$에 대하여 $c_i = c$인 $i \in \{1, \dots, r\}$ 전체의 집합 위의 $m_i$의 [[sum-over-a-finite-set|합]]을 $A$에서 **$c$의 계수의 합**이라 하자. 그런 $i$가 없으면 $0$이다. 모든 $k$-입방체 $c$에서 $A$와 $B$의 $c$의 계수의 합이 같으면 $\int_A \omega = \int_B \omega$이다. 특히 모든 $c$에서 $A$의 $c$의 계수의 합이 $0$이면 $\int_A \omega = 0$이다.
   - (ii) (빼기) $k \ge 1$이라 하자. $A$에서 계수가 $0$이거나 $c_i$가 퇴화한 입방체인 항을 모두 빼고 나머지를 순서대로 늘어놓은 사슬을 $A'$이라 하면 $\int_A \omega = \int_{A'} \omega$이다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (4)의 뜻의 퇴화이다.
5. (열린집합 위의 형식에서도) $A$와 $B$의 적분이 같으면, 두 상을 포함하는 $\mathbb{R}^n$의 모든 열린집합 $U$와 $U$ 위의 모든 연속인 $k$-형식 $\omega$에서 $\int_A \omega = \int_B \omega$이다. 따라서 $W$가 두 상을 포함하는 열린집합이고 $\psi : W \to \mathbb{R}^l$이 연속미분가능하면 $\psi \circ A$와 $\psi \circ B$의 적분이 같다.

$\mathbb{R}^n$의 곡선들을 끝점과 시작점이 맞게 늘어놓은 [[chain-of-curves|곡선열]]과 달리, 입방체 사슬에는 이웃한 입방체가 맞닿아야 한다는 조건이 없고 계수가 있다.
:::

:::english
$n$, $l$ are natural numbers and $k$, $r$ nonnegative integers; all notions are those of the corresponding entries. A **chain of $k$-cubes** in $\mathbb{R}^n$ is a function on $\{1, \dots, r\}$ sending $i$ to a pair $(m_i, c_i)$ of a real number $m_i$, the **coefficient**, and a $k$-cube $c_i$ in $\mathbb{R}^n$; it is written $m_1c_1 + \cdots + m_rc_r$. The domains may differ, cubes may repeat, coefficients may be $0$, and the sign $+$ does not mean adding values. For $r = 0$ it is the **empty chain**. A single cube $c$ stands for $1c$. The **image** of $A = m_1c_1 + \cdots + m_rc_r$ is the union of the images of the $c_i$ ($\emptyset$ for the empty chain); $A$ is a chain in $S$ if its image is contained in $S$, and $q$ times continuously differentiable if all $c_i$ are.

The **sum** $A + B$ is $A$ followed by $B$, and $mA$ is obtained by multiplying every coefficient by the real number $m$; $A - B = A + (-1)B$ and $-A = (-1)A$. For chains $B_1, \dots, B_r$ and real numbers $m_1, \dots, m_r$, the chain $m_1B_1 + \cdots + m_rB_r$ lists $m_1B_1, \dots, m_rB_r$ in this order (the empty chain for $r = 0$). If $\psi : W \to \mathbb{R}^l$ is continuously differentiable on an open set $W$ containing the image of $A$, then $\psi \circ A = m_1(\psi \circ c_1) + \cdots + m_r(\psi \circ c_r)$. For a continuous $k$-form $\omega$ on an open set containing the image of $A$ we set $\int_A \omega = \sum_{i=1}^{r} m_i \int_{c_i} \omega$, which is $0$ for $r = 0$.

Two chains of $k$-cubes $A$, $B$ in $\mathbb{R}^n$ **have the same integrals** if $\int_A \omega = \int_B \omega$ for every continuous $k$-form $\omega$ on all of $\mathbb{R}^n$. This is weaker than equality of the two sequences.

1. (Image and integral) (i) The image of $A$ is a compact subset of $\mathbb{R}^n$; the image of $A + B$ is the union of the two images and that of $mA$ is the image of $A$. (ii) For continuous $k$-forms $\omega$, $\omega'$ on an open set containing both images and real $a$, $a'$, $m$: $\int_A (a\,\omega + a'\omega') = a\int_A \omega + a'\int_A \omega'$, $\int_{A+B} \omega = \int_A \omega + \int_B \omega$ and $\int_{mA} \omega = m\int_A \omega$. The integral over $m_1B_1 + \cdots + m_rB_r$ is $\sum_{i=1}^{r} m_i \int_{B_i} \omega$. (iii) If $\omega$, $\omega'$ are continuous $k$-forms on two open sets containing the image of $A$ and agree at all points of the image, then $\int_A \omega = \int_A \omega'$.
2. (Composition) If $W$ is an open set containing the image of $A$, $\psi : W \to \mathbb{R}^l$ is continuously differentiable and $\eta$ is a continuous $k$-form on an open set of $\mathbb{R}^l$ containing $\psi(W)$, then $\int_{\psi \circ A} \eta = \int_A \psi^*\eta$. If $W$ also contains the image of $B$, then $\psi \circ (A + B) = \psi \circ A + \psi \circ B$; and $\psi \circ (mA) = m(\psi \circ A)$.
3. (Having the same integrals) (i) This is an equivalence relation on chains of $k$-cubes in $\mathbb{R}^n$. (ii) If $A$, $A'$ have the same integrals and so do $B$, $B'$, then so do $A + B$, $A' + B'$ and, for real $m$, so do $mA$, $mA'$.
4. (Simplifying a chain) The equalities below hold for every continuous $k$-form $\omega$ on any open set containing the images of the two chains. (i) For $A = m_1c_1 + \cdots + m_rc_r$ and a $k$-cube $c$, the sum of the $m_i$ over all $i$ with $c_i = c$ is called the **total coefficient** of $c$ in $A$ ($0$ if there is no such $i$). If every $k$-cube has the same total coefficient in $A$ and in $B$, then $\int_A \omega = \int_B \omega$. In particular, if all total coefficients of $A$ are $0$, then $\int_A \omega = 0$. (ii) Let $k \ge 1$ and let $A'$ be obtained from $A$ by deleting all terms whose coefficient is $0$ or whose cube is degenerate. Then $\int_A \omega = \int_{A'} \omega$.
5. (Forms on open sets) If $A$ and $B$ have the same integrals, then $\int_A \omega = \int_B \omega$ for every open set $U$ of $\mathbb{R}^n$ containing both images and every continuous $k$-form $\omega$ on $U$. Hence if $W$ is an open set containing both images and $\psi : W \to \mathbb{R}^l$ is continuously differentiable, then $\psi \circ A$ and $\psi \circ B$ have the same integrals.

Unlike a chain of curves, a chain of cubes has coefficients, and consecutive cubes need not fit together.
:::

## 직관

입방체 하나로 덮기 어려운 모양은 여러 조각으로 나누어 덮고 적분을 더하면 됩니다. 입방체 사슬은 어떤 조각들을 몇 배로 세어 더할지 적은 목록입니다. 계수 $-1$은 그 조각의 적분을 빼라는 뜻이고, 계수 $2$는 두 번 세라는 뜻입니다.

목록이므로 차례를 바꾸면 다른 사슬입니다. 그러나 적분은 차례에 상관없고, 같은 조각을 두 번 적든 계수를 $2$로 적든 같습니다. 적분만 보면 구별되지 않는 사슬들을 한데 묶어 부르는 말이 "적분이 같다"입니다. 실제로 사슬을 다룰 때는 정확히 같은 목록인지보다 적분이 같은지가 중요합니다.

적분이 같아도 상은 다를 수 있습니다. 사슬 $c - c$의 적분은 늘 $0$이어서 빈 사슬과 적분이 같지만, 상은 $c$의 상이고 빈 사슬의 상은 $\emptyset$입니다. 그래서 (5)는 두 상을 모두 포함하는 열린집합에서 말합니다.

## 증명

:::idea
(1)–(4)는 입방체 하나의 적분의 성질을 유한 합으로 옮긴 것입니다. (5)에서는 $U$ 위에서만 정해진 형식을 $\mathbb{R}^n$ 전체의 연속인 형식으로 바꿔야 합니다. 두 상의 합집합 $K$에서는 $1$이고 $K$에서 조금 떨어지면 $0$이 되는 연속함수를 곱한 뒤 $U$ 밖에서 $0$으로 두면, $K$ 위의 값은 그대로이므로 적분도 그대로입니다.
:::

:::hint
(5)에서 $K$까지의 거리로 만든 함수 $\max\{0,\ 1 - \operatorname{dist}(x, K)/\rho\}$를 생각하세요. $\rho$는 $K$에서 거리가 $\rho$ 이하인 점이 모두 $U$에 들도록 작게 잡습니다.
:::

:::proof
$A = m_1c_1 + \cdots + m_rc_r$, $B = m'_1c'_1 + \cdots + m'_sc'_s$라 하자. "입방체 적분 ($j$)"는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 번호이고, 유한 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 그 항목의 (2)의 (i)에 의해 $\sum_{i=1}^{r}$은 $\{1, \dots, r\}$ 위의 합이다.

**1의 증명.** (i) $k \ge 1$이면 [[cube-in-rn|k-입방체]]의 (2)에 의해, $k = 0$이면 상이 점 하나이므로 $c_i$의 상은 콤팩트 부분집합이다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (6)에 의해 유한 개의 콤팩트 부분집합의 합집합은 콤팩트이고, $r = 0$이어도 된다. 나머지는 상의 정의이다.

(ii) 첫째 등식은 입방체 적분 (2)를 $i$마다 쓰고 합의 선형성(그 항목의 (4)의 (i))을 쓴 것이다. $A + B$의 $i$번째 항은 $i \le r$이면 $(m_i, c_i)$이고 $r < i \le r + s$이면 $(m'_{i-r}, c'_{i-r})$이므로, 둘째 등식은 $\{1, \dots, r + s\}$를 두 부분으로 나누어 더한 것이다(그 항목의 (5)의 (i)과 (3)). 셋째 등식은 합의 선형성이다. 마지막 문장은 둘째와 셋째 등식에서 $r$에 대한 귀납으로 나온다.

(iii) 입방체 적분 (1)의 (ii)를 $i$마다 쓴다.

**2의 증명.** 입방체 적분 (3)의 (i)에 의해 $\int_{\psi \circ c_i} \eta = \int_{c_i} \psi^*\eta$이다. $m_i$를 곱해 더하면 첫째 등식이다. 나머지는 $i$번째 항을 견주면 된다.

**3의 증명.** (i) 모든 $\omega$에서 두 실수가 같다는 조건이므로 반사, 대칭, 추이가 성립한다. (ii) (1)의 (ii)의 둘째와 셋째 등식에서 나온다.

**4의 증명.** (i) $c_1, \dots, c_r, c'_1, \dots, c'_s$로 이루어진 유한집합을 $J$라 하자. $A$에서 $c \in J$의 계수의 합을 $M_c$라 하면, $\{1, \dots, r\}$를 $c_i = c$인 $i$들로 나누어 더해(유한집합 위의 합의 (6))
$$
\begin{aligned}
\int_A \omega &= \sum_{c \in J}\ \sum_{i:\, c_i = c} m_i \int_{c} \omega \\
&= \sum_{c \in J} M_c \int_c \omega
\end{aligned}
$$
이다. $\int_c \omega$는 $c$의 상이 $\omega$의 정의역에 들므로 정해진다. $B$도 같은 식이고 가정에 의해 $M_c$가 같으므로 두 적분이 같다. 마지막 문장은 $B$가 빈 사슬인 경우이다.

(ii) 뺀 항의 $m_i\int_{c_i} \omega$는 $m_i = 0$이면 $0$이고, $c_i$가 퇴화한 입방체이면 입방체 적분 (4)의 (i)에 의해 $0$이다. 값이 $0$인 항을 빼도 합은 같다(유한집합 위의 합의 (5)의 (ii)). $A'$의 상은 $A$의 상에 포함된다.

**5의 증명.** $K$를 $A$의 상과 $B$의 상의 합집합이라 하자. $K = \emptyset$이면 $A$와 $B$는 빈 사슬이고(입방체의 상은 공집합이 아니다) 두 적분은 $0$이다. $K \ne \emptyset$이라 하자. (1)의 (i)에 의해 $K$는 콤팩트이다. [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]]의 (4)의 (i)에 의해, $K_\rho = \{x \in \mathbb{R}^n : \operatorname{dist}(x, K) \le \rho\}$로 쓸 때 $K_\rho \subseteq U$인 양수 $\rho$가 있고 $K_\rho$는 콤팩트이다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. $x \in \mathbb{R}^n$에서
$$
\chi(x) = \max\Bigl\{0,\ 1 - \frac{\operatorname{dist}(x, K)}{\rho}\Bigr\}
$$
로 정한다. $s \le t$이면 $0 \le \max\{0, t\} - \max\{0, s\} \le t - s$이므로, 점과 집합 사이의 거리의 (3)에 의해 $|\chi(x) - \chi(y)| \le \lVert x - y \rVert / \rho$이고 $\chi$는 연속이다. $x \in K$이면 $\operatorname{dist}(x, K) = 0$이므로 $\chi(x) = 1$이고, $x \notin K_\rho$이면 $\chi(x) = 0$이다.

$\mathbb{R}^n$ 위의 $k$-형식 $\tilde{\omega}$를 $x \in U$이면 $\tilde{\omega}(x) = \chi(x)\,\omega(x)$, $x \notin U$이면 $\tilde{\omega}(x) = 0$으로 정한다. $\tilde{\omega}$가 연속임을 보이자. $I \in \mathscr{P}_k(\{1, \dots, n\})$이라 하자. 계수함수 $\tilde{\omega}_I$는 $U$에서 $\chi\,\omega_I$와 같고, $V = \mathbb{R}^n - K_\rho$에서는 $0$이다. $\chi\,\omega_I : U \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (5)에 의해 연속이다. $K_\rho$는 콤팩트이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 닫힌집합이고 $V$는 열린집합이며, $K_\rho \subseteq U$이므로 $U \cup V = \mathbb{R}^n$이다. 그러므로 $\mathbb{R}^n$의 모든 점은 $\tilde{\omega}_I$가 연속함수와 같아지는 열린 공의 중심이고, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에서 $\delta$를 그 공의 반지름 이하로 잡으면 $\tilde{\omega}_I$는 그 점에서 연속이다. 따라서 $\tilde{\omega}$는 연속이다.

$K$의 모든 점 $x$에서 $\tilde{\omega}(x) = \omega(x)$이므로 (1)의 (iii)과 가정에 의해
$$
\int_A \omega = \int_A \tilde{\omega} = \int_B \tilde{\omega} = \int_B \omega
$$
이다.

마지막 문장을 보이자. $\eta$가 $\mathbb{R}^l$ 위의 연속인 $k$-형식이면 [[pullback-of-a-form|형식의 당김]]의 (1)에 의해 $\psi^*\eta$는 $W$ 위의 연속인 $k$-형식이다. (2)와 방금 보인 것을 쓰면 $\int_{\psi \circ A} \eta = \int_A \psi^*\eta = \int_B \psi^*\eta = \int_{\psi \circ B} \eta$이다.
:::

## 예시와 반례

:::example[계수가 붙은 두 선분]
$T = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$에서 $c_1(te_1) = (2t, 0)$, $c_2(te_1) = (1, 3t)$로 정한 $\mathbb{R}^2$의 두 1-입방체와 사슬 $A = 2c_1 - 3c_2$를 봅시다. $\omega = (x_1 + x_2)\,dx_1 + x_1\,dx_2$이면 $\partial_1 c_1(te_1) = (2, 0)$, $\partial_1 c_2(te_1) = (0, 3)$이므로
$$
\begin{gathered}
\int_{c_1} \omega = \int_0^1 2t \cdot 2\,dt = 2, \\
\int_{c_2} \omega = \int_0^1 1 \cdot 3\,dt = 3
\end{gathered}
$$
이고 $\int_A \omega = 2 \cdot 2 - 3 \cdot 3 = -5$입니다. $c_1$의 끝점 $(2, 0)$과 $c_2$의 시작점 $(1, 0)$이 달라도 사슬입니다.
:::

:::example[상자를 나눈 사슬]
$c : T \to \mathbb{R}^n$이 $k$-입방체이고($k \ge 1$) $T$를 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (6)처럼 $T_1$, $T_2$로 나누면, $c$와 $c|_{T_1} + c|_{T_2}$는 입방체의 개수가 다른 사슬이지만 적분이 같습니다. (3)의 (ii)에 의해 $5c$와 $5c|_{T_1} + 5c|_{T_2}$도 적분이 같습니다.
:::

:::counterexample[상수 형식의 적분이 모두 같아도 적분이 같은 것은 아니다]
$T$는 첫째 예의 것이고 $c(te_1) = te_1$, $c'(te_1) = (t + 1)e_1$인 $\mathbb{R}^1$의 두 1-입방체를 봅시다. 실수 $a$마다 상수 형식 $a\,dx_1$의 적분은 둘 다 $a$입니다. 그러나 $x_1\,dx_1$의 적분은
$$
\begin{gathered}
\int_c x_1\,dx_1 = \int_0^1 t\,dt = \frac{1}{2}, \\
\int_{c'} x_1\,dx_1 = \int_0^1 (t + 1)\,dt = \frac{3}{2}
\end{gathered}
$$
으로 다르므로 $c$와 $c'$의 적분은 같지 않습니다. 정의가 모든 연속인 $k$-형식을 쓰는 까닭입니다.
:::

## 확인 질문

:::check[0-입방체 사슬 위의 적분은 무엇인가?]
$A = m_1p_1 + \cdots + m_rp_r$이고 $p_i$가 점이면 연속함수 $f$에 대하여 $\int_A f = m_1f(p_1) + \cdots + m_rf(p_r)$입니다. 점 $p_i$에 무게 $m_i$를 놓고 $f$의 값을 더한 것입니다. 여기의 $m_1p_1 + \cdots + m_rp_r$은 사슬의 표기이지 벡터의 일차결합이 아닙니다. 두 점 $p$, $q$의 사슬 $q - p$ 위의 적분은 $f(q) - f(p)$입니다. 벡터 $q - p \in \mathbb{R}^n$에서의 $f$의 값을 뜻하지 않습니다.
:::

:::check[A + B 와 B + A 는 같은 사슬인가?]
열로서는 다를 수 있습니다. $A = c$, $B = c'$이고 $c \ne c'$이면 $A + B$의 첫째 항은 $(1, c)$이고 $B + A$의 첫째 항은 $(1, c')$입니다. 그러나 어느 입방체의 계수의 합도 두 사슬에서 같으므로 (4)의 (i)에 의해 적분은 같습니다.
:::

:::check[적분이 같다는 것을 왜 상을 포함하는 U 마다가 아니라 ℝⁿ 전체의 형식으로 정했는가?]
추이가 정의에서 곧바로 나오게 하려는 것입니다. $A$와 $B$, $B$와 $C$의 적분이 같을 때 $A$와 $C$를 견주려면, $A$와 $C$의 상만 포함하는 $U$ 위의 형식은 $B$ 위에서 적분할 수 없을 수도 있습니다. $\mathbb{R}^n$ 전체의 형식은 어느 사슬 위에서나 적분할 수 있습니다. $U$ 위의 형식에서도 같다는 것은 (5)로 증명합니다.
:::
