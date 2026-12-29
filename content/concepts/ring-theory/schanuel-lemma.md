---
title: 샤누엘 보조정리
title_en: Schanuel's Lemma
aliases: [샤뉴엘 보조정리, 샤누엘의 보조정리, 사영 가군으로 가는 비교, Schanuel lemma, comparison of projective presentations]
kind: lemma
field: ring-theory
msc: ["13C10", "18G10"]
level: undergrad
summary: "한 가군으로 가는 두 전사의 핵은 정의역이 사영 가군이면 서로 엇갈려 직합한 것이 동형이다. 그 동형사상을 두 올림으로 적고, 핵이 유한생성인지와 사영 가군인지가 전사를 어떻게 잡는지에 관계없음을 보인다. 가군 사이의 준동형을 핵 사이의 준동형으로 옮기는 비교도 함께 증명한다."
requires: [integers-modulo-n, finitely-generated-module-is-quotient-of-free, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, direct-sum-of-modules, rank-of-free-module-over-a-domain, exact-sequence-of-modules, finitely-generated-projective-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Rings of finite global dimension 절(Section 00O2), Lemma 00O3, algebra.tex:26502–26584; Ext groups 절(Section 00LO), Lemma 00LS, 17511–17558"
    checked: original
    note: "Lemma 00O3 의 증명은 두 가지이다. 앞의 것은 P₁ ⊕ P₂ → M 의 핵 N 에서 P₁, P₂ 로 가는 두 전사가 갈라진다는 것을 쓰고, 뒤의 것은 두 올림이 주는 행렬 S, T 를 쓴다. (1)은 둘을 합쳐 당김 W 의 원소로 적은 것이다. 출처의 N 은 두 사상의 합의 핵이고 W 와는 한 성분의 부호가 다르다. Lemma 00LS 는 자유 가군으로 된 열에서 분해로 가는 사상이 있고 그 둘이 호모토피로 이어진다는 것이며, (5)는 그 첫 단계를 짧은 완전열과 사영 가군에서 적은 것이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "5장 2절, Lemma 2.7, Corollary 2.8, p.251"
    checked: original
    note: "출처는 Lemma 2.7 에서 두 올림 u, v 로 P₁ ⊕ P₂ 의 서로 역인 두 동형사상을 행렬로 적고, 그것을 제한하여 핵의 동형을 얻는다. (1)의 Θ 는 부호와 성분의 순서를 바꾸면 그 제한과 같다. Corollary 2.8 이 (2)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 직합과 그 원소 $(x, y)$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 사영 가군과 올림은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이고, 사영 가군은 늘 유한생성이다.

(1)–(4)에서는 오른쪽 끝이 같은 $R$-가군의 두 짧은 완전열
$$
\begin{gathered}
0 \to K \xrightarrow{\ j\ } P \xrightarrow{\ \varphi\ } M \to 0, \\
0 \to K' \xrightarrow{\ j'\ } P' \xrightarrow{\ \varphi'\ } M \to 0
\end{gathered}
$$
이 주어졌다고 하자.

1. (올림이 주어진 꼴) $\varphi' \circ h = \varphi$인 $R$-준동형 $h : P \to P'$과 $\varphi \circ h' = \varphi'$인 $R$-준동형 $h' : P' \to P$가 있다고 하자. $P$와 $P'$은 사영 가군이 아니어도 된다. $W = \{(p, p') \in P \oplus P' : \varphi(p) = \varphi'(p')\}$로 둔다.
   - (i) $W$는 $P \oplus P'$의 부분가군이고, 다음 두 함수는 동형사상이다.
     $$
     \begin{aligned}
     &K \oplus P' \to W, \\
     &\quad (a, p') \text{의 값은 } \\
     &\qquad (j(a) + h'(p'),\ p'), \\
     &K' \oplus P \to W, \\
     &\quad (b, p) \text{의 값은 } \\
     &\qquad (p,\ h(p) + j'(b))
     \end{aligned}
     $$
   - (ii) 함수 $\Theta : K \oplus P' \to K' \oplus P$로서, $\Theta(a, p') = (b, p)$인 것이 정확히
     $$
     \begin{aligned}
     p &= j(a) + h'(p'), \\
     p' &= h(p) + j'(b)
     \end{aligned}
     $$
     일 때인 것이 정확히 하나 있고, $\Theta$는 동형사상이다. 따라서 $K \oplus P' \cong K' \oplus P$이다.
2. (사영 가군인 꼴) $P$와 $P'$이 사영 가군이면 (1)과 같은 $h$, $h'$이 있고, 따라서 $K \oplus P' \cong K' \oplus P$이다. 특히 $P = R^m$, $P' = R^n$($m, n \ge 0$)이면 $K \oplus R^n \cong K' \oplus R^m$이다.
3. (핵의 유한생성) (1)과 같은 $h$, $h'$이 있고 $P$와 $P'$이 유한생성이면, $K$가 유한생성인 것은 정확히 $K'$이 유한생성일 때이다. 특히 $P$와 $P'$이 사영 가군이면 그렇다.
4. (사영 가군인 핵) $P$와 $P'$이 사영 가군이면, $K$가 사영 가군인 것은 정확히 $K'$이 사영 가군일 때이다. 거기에 더해 $M$이 사영 가군이면 $K$와 $K'$은 둘 다 사영 가군이다.
5. (핵 사이의 준동형) $0 \to K \xrightarrow{j} P \xrightarrow{\varphi} M \to 0$과 $0 \to K_1 \xrightarrow{j_1} P_1 \xrightarrow{\varphi_1} M_1 \to 0$이 $R$-가군의 짧은 완전열이고 $u : M \to M_1$이 $R$-준동형이라 하자.
   - (i) $P$가 사영 가군이면 $\varphi_1 \circ h = u \circ \varphi$인 $R$-준동형 $h : P \to P_1$이 있다.
   - (ii) $h : P \to P_1$이 $\varphi_1 \circ h = u \circ \varphi$인 $R$-준동형이면, $j_1 \circ h_K = h \circ j$인 함수 $h_K : K \to K_1$이 정확히 하나 있고 $h_K$는 $R$-준동형이다.
   - (iii) $h, g : P \to P_1$이 둘 다 (ii)와 같은 $R$-준동형이면, 모든 $p \in P$에서 $h(p) - g(p) = j_1(t(p))$인 함수 $t : P \to K_1$이 정확히 하나 있다. $t$는 $R$-준동형이고, 모든 $a \in K$에서 $h_K(a) - g_K(a) = t(j(a))$이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-homomorphisms and isomorphisms are those of the entry on module homomorphisms, finitely generated is as in the entry on generated submodules, direct sums and their elements $(x, y)$ are those of the entry on finite direct sums, and short exact sequences are those of the entry on exact sequences. Projective modules and lifts are those of the entry on finitely generated projective modules, and projective modules are always finitely generated.

In (1)–(4) let two short exact sequences of $R$-modules
$$
\begin{gathered}
0 \to K \xrightarrow{\ j\ } P \xrightarrow{\ \varphi\ } M \to 0, \\
0 \to K' \xrightarrow{\ j'\ } P' \xrightarrow{\ \varphi'\ } M \to 0
\end{gathered}
$$
with the same right-hand end be given.

1. (The form with given lifts) Suppose there are an $R$-homomorphism $h : P \to P'$ with $\varphi' \circ h = \varphi$ and an $R$-homomorphism $h' : P' \to P$ with $\varphi \circ h' = \varphi'$. $P$ and $P'$ need not be projective modules. Put $W = \{(p, p') \in P \oplus P' : \varphi(p) = \varphi'(p')\}$.
   - (i) $W$ is a submodule of $P \oplus P'$, and the following two functions are isomorphisms.
     $$
     \begin{aligned}
     &K \oplus P' \to W, \\
     &\quad (a, p') \text{ has value } \\
     &\qquad (j(a) + h'(p'),\ p'), \\
     &K' \oplus P \to W, \\
     &\quad (b, p) \text{ has value } \\
     &\qquad (p,\ h(p) + j'(b))
     \end{aligned}
     $$
   - (ii) There is exactly one function $\Theta : K \oplus P' \to K' \oplus P$ such that $\Theta(a, p') = (b, p)$ if and only if
     $$
     \begin{aligned}
     p &= j(a) + h'(p'), \\
     p' &= h(p) + j'(b),
     \end{aligned}
     $$
     and $\Theta$ is an isomorphism. Hence $K \oplus P' \cong K' \oplus P$.
2. (The projective form) If $P$ and $P'$ are projective modules, then $h$, $h'$ as in (1) exist, and hence $K \oplus P' \cong K' \oplus P$. In particular, if $P = R^m$ and $P' = R^n$ ($m, n \ge 0$), then $K \oplus R^n \cong K' \oplus R^m$.
3. (Finite generation of the kernel) If $h$, $h'$ as in (1) exist and $P$ and $P'$ are finitely generated, then $K$ is finitely generated if and only if $K'$ is finitely generated. In particular this holds if $P$ and $P'$ are projective modules.
4. (Projective kernels) If $P$ and $P'$ are projective modules, then $K$ is a projective module if and only if $K'$ is a projective module. If moreover $M$ is a projective module, then $K$ and $K'$ are both projective modules.
5. (Homomorphisms between kernels) Let $0 \to K \xrightarrow{j} P \xrightarrow{\varphi} M \to 0$ and $0 \to K_1 \xrightarrow{j_1} P_1 \xrightarrow{\varphi_1} M_1 \to 0$ be short exact sequences of $R$-modules and $u : M \to M_1$ an $R$-homomorphism.
   - (i) If $P$ is a projective module, there is an $R$-homomorphism $h : P \to P_1$ with $\varphi_1 \circ h = u \circ \varphi$.
   - (ii) If $h : P \to P_1$ is an $R$-homomorphism with $\varphi_1 \circ h = u \circ \varphi$, there is exactly one function $h_K : K \to K_1$ with $j_1 \circ h_K = h \circ j$, and $h_K$ is an $R$-homomorphism.
   - (iii) If $h, g : P \to P_1$ are both $R$-homomorphisms as in (ii), there is exactly one function $t : P \to K_1$ with $h(p) - g(p) = j_1(t(p))$ for all $p \in P$. $t$ is an $R$-homomorphism, and $h_K(a) - g_K(a) = t(j(a))$ for all $a \in K$.
:::

## 직관

유한생성 가군 $M$을 생성원으로 적으면 전사 $R^m \to M$이 생기고, 그 핵은 생성원 사이의 관계식입니다. 생성원을 바꾸면 핵도 바뀝니다. $M$이 정하는 것은 핵 자체가 아니라 무엇일까요? 이 보조정리는 핵에 사영 가군을 직합해도 되는 만큼만 달라진다고 답합니다. 두 핵에 상대편의 $P'$과 $P$를 더하면 같은 것이 됩니다.

증명은 두 표현을 한꺼번에 보는 것입니다. $W$는 $M$의 같은 원소를 나타내는 두 표현의 짝 $(p, p')$ 전체입니다. 짝을 적는 방법이 둘 있습니다. $p'$을 먼저 정하면 $p$는 $h'(p')$에서 $K$만큼 움직일 수 있으므로 짝은 $K$의 원소와 $p'$으로 정해집니다. $p$를 먼저 정하면 $K'$의 원소와 $p$로 정해집니다. 같은 $W$를 두 가지로 적었으므로 $K \oplus P'$과 $K' \oplus P$는 동형입니다. $W$는 범주론의 [[pullback|당김]]을 가군에서 원소로 적은 것입니다.

(1)을 따로 적은 것은 필요한 것이 올림 $h$, $h'$ 둘뿐이기 때문입니다. 사영 가군이라는 가정은 이 둘을 얻는 데만 쓰입니다.

(5)는 같은 생각을 $M$ 사이의 준동형으로 넓힌 것입니다. $u : M \to M_1$을 올린 $h$는 하나로 정해지지 않을 수 있고, 핵으로 옮긴 $h_K$도 그렇습니다. 그러나 두 $h_K$의 차이는 $K$에서만 정의된 것이 아니라 $P$ 전체에서 정의된 준동형 $t$를 $K$로 제한한 것입니다. 이 차이를 무시하는 양을 만들면 $h$를 어떻게 잡아도 같은 답을 얻습니다.

## 증명

:::idea
$W$의 원소 $(p, p')$에서 $p - h'(p')$은 $\varphi$가 없애므로 $K$에서 오고, $p' - h(p)$는 $\varphi'$이 없애므로 $K'$에서 온다.
:::

:::hint
$(j(a) + h'(p'), p')$은 왜 $W$에 드는가? 거꾸로 $(p, p') \in W$이면 $a$는 무엇이어야 하는가?
:::

:::hint
(5)의 (iii)에서 $\varphi_1(h(p) - g(p))$는 무엇인가?
:::

:::proof
가군의 완전열과 짧은 완전열의 (3)에 의해 $j$, $j'$, $j_1$은 단사이고 $\operatorname{Ran} j = \operatorname{Ker} \varphi$, $\operatorname{Ran} j' = \operatorname{Ker} \varphi'$, $\operatorname{Ran} j_1 = \operatorname{Ker} \varphi_1$이며 $\varphi$, $\varphi'$, $\varphi_1$은 전사이다.

**1의 증명.** (i) $(p, p')$을 $\varphi(p) - \varphi'(p')$으로 보내는 함수 $P \oplus P' \to M$은 가군의 유한 직합의 (5)의 (i)에 의해 $R$-준동형이고 $W$는 그 핵이므로 부분가군이다. 첫째 함수를 $\alpha$, 둘째 함수를 $\beta$라 하자. 두 성분이 모두 $R$-준동형이므로 가군의 유한 직합의 (5)에 의해 둘 다 $P \oplus P'$으로의 $R$-준동형이다.
$$
\begin{aligned}
\varphi(j(a) + h'(p')) &= 0 + \varphi'(p'), \\
\varphi'(h(p) + j'(b)) &= \varphi(p) + 0
\end{aligned}
$$
이므로 $\alpha$와 $\beta$의 값은 $W$에 든다.

$\alpha(a, p') = 0$이면 $p' = 0$이고 $j(a) = 0$이므로 $a = 0$이다. $(p, p') \in W$이면 $\varphi(p - h'(p')) = \varphi(p) - \varphi'(p') = 0$이므로 $p - h'(p') = j(a)$인 $a \in K$가 있고 $\alpha(a, p') = (p, p')$이다. 따라서 $\alpha : K \oplus P' \to W$는 전단사인 $R$-준동형, 곧 동형사상이다.

$\beta(b, p) = 0$이면 $p = 0$이고 $j'(b) = 0$이므로 $b = 0$이다. $(p, p') \in W$이면 $\varphi'(p' - h(p)) = \varphi'(p') - \varphi(p) = 0$이므로 $p' - h(p) = j'(b)$인 $b \in K'$이 있고 $\beta(b, p) = (p, p')$이다. 따라서 $\beta : K' \oplus P \to W$는 동형사상이다.

(ii) $\Theta = \beta^{-1} \circ \alpha$로 두면 $\Theta$는 동형사상이다. $\Theta(a, p') = (b, p)$인 것은 정확히 $\alpha(a, p') = \beta(b, p)$일 때이고, 두 성분을 견주면 이것이 적힌 두 등식이다. 이 조건이 모든 $(a, p')$에서 값을 정하므로 그런 함수는 하나뿐이다.

**2의 증명.** $P$가 사영 가군이고 $\varphi'$이 전사이므로 $\varphi'$에 대한 $\varphi$의 올림 $h$가 있다. $P'$이 사영 가군이고 $\varphi$가 전사이므로 $\varphi$에 대한 $\varphi'$의 올림 $h'$이 있다. (1)의 (ii)를 쓴다. $R^m$과 $R^n$은 유한생성 사영 가군의 (3)에 의해 사영 가군이다.

**3의 증명.** $K$가 유한생성이라 하자. $P'$도 유한생성이므로 [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (3)의 (ii)에 의해 $K \oplus P'$은 유한생성이다. $\operatorname{pr}_1 \circ \Theta : K \oplus P' \to K'$은 전사 $R$-준동형이므로 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $K'$은 유한생성이다. 거꾸로 $K'$이 유한생성이면 $P$가 유한생성이므로 $K' \oplus P$가 유한생성이고, 전사 $\operatorname{pr}_1 \circ \Theta^{-1} : K' \oplus P \to K$에 의해 $K$도 유한생성이다. $P$와 $P'$이 사영 가군이면 둘 다 유한생성이고 (2)에 의해 $h$, $h'$이 있다.

**4의 증명.** 유한생성 사영 가군의 (4)의 (i)에 의해 $K$가 사영 가군인 것은 정확히 $K \oplus P'$이 사영 가군일 때이고, $K'$이 사영 가군인 것은 정확히 $K' \oplus P$가 사영 가군일 때이다. (2)와 유한생성 사영 가군의 (2)에 의해 두 직합 가운데 하나가 사영 가군이면 다른 하나도 그렇다. $M$이 사영 가군이면 유한생성 사영 가군의 (5)의 (iii)을 두 짧은 완전열에 쓴다.

**5의 증명.** (i) $\varphi_1$이 전사이므로 $\varphi_1$에 대한 $u \circ \varphi$의 올림이 있다.

(ii) $a \in K$이면 $\varphi_1(h(j(a))) = u(\varphi(j(a))) = 0$이므로 $h(j(a)) = j_1(c)$인 $c \in K_1$이 있고, $j_1$이 단사이므로 하나뿐이다. 따라서 $h_K$가 정확히 하나 있다. $r \in R$, $a, a' \in K$이면
$$
\begin{aligned}
j_1(h_K(ra + a')) &= r\,h(j(a)) + h(j(a')) \\
&= j_1(r\,h_K(a) + h_K(a'))
\end{aligned}
$$
이고 $j_1$이 단사이므로 $h_K$는 가군 준동형의 (2)에 의해 $R$-준동형이다.

(iii) $\varphi_1(h(p) - g(p)) = u(\varphi(p)) - u(\varphi(p)) = 0$이므로 $h(p) - g(p) = j_1(c)$인 $c \in K_1$이 정확히 하나 있고, 이 $c$를 $t(p)$로 하는 함수 $t$가 조건을 만족하는 하나뿐인 함수이다. $r \in R$, $p, q \in P$이면
$$
\begin{aligned}
j_1(t(rp + q)) &= r(h(p) - g(p)) \\
&\quad + (h(q) - g(q)) \\
&= j_1(r\,t(p) + t(q))
\end{aligned}
$$
이므로 $t$는 $R$-준동형이다. $a \in K$이면 $j_1(h_K(a) - g_K(a)) = h(j(a)) - g(j(a)) = j_1(t(j(a)))$이고 $j_1$이 단사이므로 마지막 등식이 성립한다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$의 두 표현]
$R = \mathbb{Z}$, $M = \mathbb{Z}_6$([[integers-modulo-n|법 n의 정수]])이라 합시다. 생성원 $[1]$은 $\varphi(p) = [p]$인 전사 $\varphi : \mathbb{Z} \to \mathbb{Z}_6$을 주고, 그 핵은 $K = 6\mathbb{Z}$입니다. 생성원 $[2]$, $[3]$은 $\varphi'(x, y) = [2x + 3y]$인 전사 $\varphi' : \mathbb{Z}^2 \to \mathbb{Z}_6$을 줍니다. $6$이 $2x + 3y$를 나누는 것은 정확히 $3$이 $x$를, $2$가 $y$를 나눌 때이므로, 핵은 $K' = \{(3s, 2t) : s, t \in \mathbb{Z}\}$입니다. $K \cong \mathbb{Z}$이고 $K' \cong \mathbb{Z}^2$이므로 두 핵은 동형이 아닙니다([[rank-of-free-module-over-a-domain|정역 위의 자유 가군의 자유 계수]]의 (3)).

올림은 $h(p) = (-p, p)$와 $h'(x, y) = 2x + 3y$로 잡을 수 있습니다. $2(-p) + 3p = p$이기 때문입니다. $\Theta(a, (x, y)) = (b, p)$이면 $p = a + 2x + 3y$이고 $b = (x, y) - (-p, p) = (x + p, y - p)$입니다. 곧 $a = 6r$이면
$$
\begin{aligned}
p &= 6r + 2x + 3y, \\
b &= (6r + 3x + 3y,\ -6r - 2x - 2y)
\end{aligned}
$$
입니다. $b$의 첫째 성분은 $3$의 배수, 둘째 성분은 $2$의 배수이므로 $b \in K'$입니다. $K \oplus \mathbb{Z}^2$과 $K' \oplus \mathbb{Z}$는 둘 다 $\mathbb{Z}^3$과 동형입니다.
:::

:::counterexample[한쪽이 사영 가군이 아닌 두 짧은 완전열]
$R = \mathbb{Z}$, $M = \mathbb{Z}_2$에서 $j(x) = 2x$, $\varphi(x) = [x]$인 $0 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z}_2 \to 0$과, $\varphi'$이 항등함수인 $0 \to \{0\} \to \mathbb{Z}_2 \xrightarrow{\varphi'} \mathbb{Z}_2 \to 0$을 봅시다. $K \oplus P' = \mathbb{Z} \oplus \mathbb{Z}_2$에는 $2$배하면 $0$이 되는 $0$ 아닌 원소 $(0, [1])$이 있습니다. $K' \oplus P = \{0\} \oplus \mathbb{Z}$에는 그런 원소가 없으므로 둘은 동형이 아닙니다. $h = \varphi$는 (1)의 조건을 만족하지만, $\varphi \circ h' = \varphi'$인 $h' : \mathbb{Z}_2 \to \mathbb{Z}$가 없습니다.
:::

## 확인 질문

:::check[$M$이 영가군이면 이 보조정리는 무엇을 말하는가?]
$\operatorname{Ker} \varphi = P$이고 $\operatorname{Ker} \varphi' = P'$이므로 $j : K \to P$와 $j' : K' \to P'$은 동형사상입니다. 이때 $K \oplus P' \cong K' \oplus P$는 $P \oplus P' \cong P' \oplus P$라는 말입니다. $h$와 $h'$을 둘 다 영 준동형으로 잡으면 $\Theta(a, p') = (b, p)$는 $p = j(a)$, $p' = j'(b)$라는 뜻입니다. $j$와 $j'$으로 $K$와 $K'$의 원소를 $P$와 $P'$의 원소로 읽으면 $\Theta$는 두 성분을 맞바꾸는 것입니다.
:::

:::check[$\varphi(p) = {[p]}$와 $\varphi'(p') = {[3p']}$이 주는 두 전사 $\mathbb{Z} \to \mathbb{Z}_4$에서 $h(p) = 3p$, $h'(p') = 3p'$으로 잡으면 $\Theta(4, 1)$은 무엇인가?]
두 핵은 모두 $4\mathbb{Z}$이고 $j$, $j'$은 포함 함수입니다. $3 \cdot 3p = 9p$이고 $4$가 $9p - p$를 나누므로 $\varphi' \circ h = \varphi$이고, $\varphi(3p') = [3p']$이므로 $\varphi \circ h' = \varphi'$입니다. $(a, p') = (4, 1)$이면 $p = 4 + 3 = 7$이고 $1 = 3 \cdot 7 + b$에서 $b = -20$입니다. $b$는 $4$의 배수이고 $\Theta(4, 1) = (-20, 7)$입니다. 올림을 다르게 잡으면 값도 달라질 수 있습니다.
:::
