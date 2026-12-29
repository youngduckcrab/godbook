---
title: 다섯 보조정리
title_en: Five Lemma
aliases: [오항 보조정리, 네 항 보조정리, five lemma, four lemma, "short five lemma"]
kind: lemma
field: ring-theory
msc: ["13C05", "18G35"]
level: undergrad
summary: "행이 완전하고 가환인 그림에서 이웃한 세로 준동형들이 단사인지 전사인지를 알면 가운데 세로 준동형도 단사인지 전사인지 알 수 있다. 특히 짧은 완전열 둘 사이의 가환 그림에서 세로 준동형 셋 가운데 둘이 동형사상이면 나머지도 동형사상이다."
requires: [injective-surjective-bijective, integers-modulo-n, module, module-homomorphism, module-homomorphism-examples, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, exact-sequence-of-modules]
proof: full
sources:
  - ref: stacks-project-homology
    loc: "Abelian categories 절(Section 00ZX), Lemma 05QA, homology.tex:1179–1224; Lemma 05QB, 1226–1250"
    checked: original
    note: "출처는 아벨 범주에서 진술한다. (1)과 (2)는 Lemma 05QA 의 (1)과 (2), (3)은 Lemma 05QB 이다. 출처는 05QA 의 (1)을 뱀 보조정리를 두 번 써서 얻고 (2)는 (1)의 쌍대라고 하며, 05QB 는 05QA 의 바로 나오는 결과라고 한다. 이 항목은 뱀 보조정리를 쓰지 않고 원소를 따라가며 (1)과 (2)를 따로 증명한다. (4)는 (1)–(3)에서 한쪽 끝이나 양쪽 끝의 가군을 영가군으로 둔 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군과 영가군은 그 항목의 것, $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, 완전열과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 단사와 전사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다.

$n$이 $3$ 이상인 정수이고 두 열
$$
\begin{gathered}
M_1 \xrightarrow{f_1} M_2 \xrightarrow{f_2} \cdots \xrightarrow{f_{n-1}} M_n, \\
N_1 \xrightarrow{g_1} N_2 \xrightarrow{g_2} \cdots \xrightarrow{g_{n-1}} N_n
\end{gathered}
$$
이 $R$-가군과 $R$-준동형의 완전열이라 하자. $1 \le k \le n$인 $k$마다 $R$-준동형 $\varphi_k : M_k \to N_k$가 있고, $1 \le k \le n - 1$인 모든 $k$에서
$$
\varphi_{k+1} \circ f_k = g_k \circ \varphi_k
$$
이면, $\varphi_1, \dots, \varphi_n$을 두 완전열 사이의 **가환인 세로 준동형**이라 하자. 다음이 성립한다.

1. (네 항, 전사) $n = 4$이고 $\varphi_1, \dots, \varphi_4$가 가환인 세로 준동형이라 하자. $\varphi_1$과 $\varphi_3$이 전사이고 $\varphi_4$가 단사이면 $\varphi_2$는 전사이다.
2. (네 항, 단사) $n = 4$이고 $\varphi_1, \dots, \varphi_4$가 가환인 세로 준동형이라 하자. $\varphi_1$이 전사이고 $\varphi_2$와 $\varphi_4$가 단사이면 $\varphi_3$은 단사이다.
3. (다섯 항) $n = 5$이고 $\varphi_1, \dots, \varphi_5$가 가환인 세로 준동형이라 하자. $\varphi_1$이 전사이고 $\varphi_2$와 $\varphi_4$가 동형사상이며 $\varphi_5$가 단사이면 $\varphi_3$은 동형사상이다.
4. (짧은 완전열) 두 짧은 완전열
   $$
   \begin{gathered}
   0 \to M' \xrightarrow{f} M \xrightarrow{g} M'' \to 0, \\
   0 \to N' \xrightarrow{h} N \xrightarrow{k} N'' \to 0
   \end{gathered}
   $$
   과 $R$-준동형 $\varphi' : M' \to N'$, $\varphi : M \to N$, $\varphi'' : M'' \to N''$이 있고 $\varphi \circ f = h \circ \varphi'$, $\varphi'' \circ g = k \circ \varphi$라 하자.
   - (i) $\varphi'$과 $\varphi''$이 단사이면 $\varphi$는 단사이다.
   - (ii) $\varphi'$과 $\varphi''$이 전사이면 $\varphi$는 전사이다.
   - (iii) $\varphi'$, $\varphi$, $\varphi''$ 가운데 둘이 동형사상이면 나머지 하나도 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules and zero modules are those of that entry, $R$-homomorphisms and isomorphisms are those of the entry on module homomorphisms, and exact sequences and short exact sequences are those of the entry on exact sequences. Injective and surjective are those of the entry on injective, surjective and bijective functions.

Let $n$ be an integer with $n \ge 3$ and let the two sequences
$$
\begin{gathered}
M_1 \xrightarrow{f_1} M_2 \xrightarrow{f_2} \cdots \xrightarrow{f_{n-1}} M_n, \\
N_1 \xrightarrow{g_1} N_2 \xrightarrow{g_2} \cdots \xrightarrow{g_{n-1}} N_n
\end{gathered}
$$
be exact sequences of $R$-modules and $R$-homomorphisms. If there is an $R$-homomorphism $\varphi_k : M_k \to N_k$ for each $k$ with $1 \le k \le n$, and
$$
\varphi_{k+1} \circ f_k = g_k \circ \varphi_k
$$
for all $k$ with $1 \le k \le n - 1$, we call $\varphi_1, \dots, \varphi_n$ **commuting vertical homomorphisms** between the two exact sequences. The following hold.

1. (Four terms, surjectivity) Let $n = 4$ and let $\varphi_1, \dots, \varphi_4$ be commuting vertical homomorphisms. If $\varphi_1$ and $\varphi_3$ are surjective and $\varphi_4$ is injective, then $\varphi_2$ is surjective.
2. (Four terms, injectivity) Let $n = 4$ and let $\varphi_1, \dots, \varphi_4$ be commuting vertical homomorphisms. If $\varphi_1$ is surjective and $\varphi_2$ and $\varphi_4$ are injective, then $\varphi_3$ is injective.
3. (Five terms) Let $n = 5$ and let $\varphi_1, \dots, \varphi_5$ be commuting vertical homomorphisms. If $\varphi_1$ is surjective, $\varphi_2$ and $\varphi_4$ are isomorphisms, and $\varphi_5$ is injective, then $\varphi_3$ is an isomorphism.
4. (Short exact sequences) Let
   $$
   \begin{gathered}
   0 \to M' \xrightarrow{f} M \xrightarrow{g} M'' \to 0, \\
   0 \to N' \xrightarrow{h} N \xrightarrow{k} N'' \to 0
   \end{gathered}
   $$
   be two short exact sequences and let $\varphi' : M' \to N'$, $\varphi : M \to N$, $\varphi'' : M'' \to N''$ be $R$-homomorphisms with $\varphi \circ f = h \circ \varphi'$ and $\varphi'' \circ g = k \circ \varphi$.
   - (i) If $\varphi'$ and $\varphi''$ are injective, then $\varphi$ is injective.
   - (ii) If $\varphi'$ and $\varphi''$ are surjective, then $\varphi$ is surjective.
   - (iii) If two of $\varphi'$, $\varphi$, $\varphi''$ are isomorphisms, so is the remaining one.
:::

## 직관

완전열에서 한 가군은 양옆의 가군에 묶여 있습니다. 짧은 완전열 $0 \to M' \to M \to M'' \to 0$이라면 $M$은 $M'$을 바닥에 깔고 그 위에 $M''$을 얹은 것입니다. 바닥끼리 맞고 얹은 것끼리 맞는 준동형이라면 전체도 맞아야 합니다. (4)가 그 말입니다.

항이 더 길 때는 바로 옆의 두 항 $M_2$, $M_4$뿐 아니라 한 칸 더 떨어진 항도 조금 관여합니다. $M_3$의 원소는 $M_4$에서의 상으로 구별하고, 그래도 남는 차이는 $M_2$에서 온 원소로 설명합니다. 그런데 $M_2$의 원소 가운데 $M_1$에서 온 것은 $M_3$에서 사라집니다. 무엇이 사라지는지를 두 행에서 맞추려면 $\varphi_1$이 전사여야 하고, $M_4$의 원소가 $M_3$에서 온 것인지를 두 행에서 맞추려면 $\varphi_5$가 단사여야 합니다. $\varphi_1$의 단사와 $\varphi_5$의 전사는 쓰이지 않습니다.

이 정리는 가운데 준동형이 이미 있을 때 그것이 동형사상인지를 판정합니다. 준동형을 만들어 주지는 않습니다.

## 증명

:::idea
전사를 보일 때는 $N_2$의 원소를 오른쪽으로 보내 $M_3$의 원소와 맞춘 뒤 왼쪽으로 돌아오고, 남은 오차를 $N_1$에서 고친다. 단사를 보일 때는 $\varphi_3$이 없애는 원소를 왼쪽으로 두 번 거슬러 올라간다.
:::

:::hint
(1)에서 $n \in N_2$이면 $g_2(n) = \varphi_3(m)$인 $m \in M_3$이 있다. $f_3(m) = 0$임을 보이는 데 $\varphi_4$가 단사라는 것을 어떻게 쓰는가?
:::

:::hint
(2)에서 $\varphi_3(m) = 0$이면 $m = f_2(x)$인 $x \in M_2$가 있다. $x$ 자신이 $0$일 필요는 없다. $x$가 $M_1$에서 왔음을 보이면 충분하다.
:::

:::proof
완전열에서는 이웃한 두 준동형의 합성이 영 준동형이다([[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (2)).

**1의 증명.** $n \in N_2$라 하자. $\varphi_3$이 전사이므로 $\varphi_3(m) = g_2(n)$인 $m \in M_3$이 있다. 그러면
$$
\begin{aligned}
\varphi_4(f_3(m)) &= g_3(\varphi_3(m)) \\
&= g_3(g_2(n)) = 0
\end{aligned}
$$
이고 $\varphi_4$가 단사이므로 $f_3(m) = 0$이다. $M_3$에서 완전하므로 $m = f_2(x)$인 $x \in M_2$가 있다. 이제
$$
\begin{aligned}
g_2(\varphi_2(x)) &= \varphi_3(f_2(x)) \\
&= \varphi_3(m) = g_2(n)
\end{aligned}
$$
이므로 $n - \varphi_2(x) \in \operatorname{Ker} g_2$이고, $N_2$에서 완전하므로 $n - \varphi_2(x) = g_1(w)$인 $w \in N_1$이 있다. $\varphi_1$이 전사이므로 $w = \varphi_1(v)$인 $v \in M_1$이 있고 $g_1(w) = g_1(\varphi_1(v)) = \varphi_2(f_1(v))$이다. 따라서 $n = \varphi_2(x + f_1(v))$이다.

**2의 증명.** $m \in M_3$이고 $\varphi_3(m) = 0$이라 하자. $\varphi_4(f_3(m)) = g_3(\varphi_3(m)) = 0$이고 $\varphi_4$가 단사이므로 $f_3(m) = 0$이다. $M_3$에서 완전하므로 $m = f_2(x)$인 $x \in M_2$가 있다. $g_2(\varphi_2(x)) = \varphi_3(f_2(x)) = \varphi_3(m) = 0$이고 $N_2$에서 완전하므로 $\varphi_2(x) = g_1(w)$인 $w \in N_1$이 있다. $\varphi_1$이 전사이므로 $w = \varphi_1(v)$인 $v \in M_1$이 있고, $\varphi_2(x) = g_1(\varphi_1(v)) = \varphi_2(f_1(v))$이다. $\varphi_2$가 단사이므로 $x = f_1(v)$이고, $m = f_2(f_1(v)) = 0$이다. $\operatorname{Ker} \varphi_3 = \{0\}$이므로 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\varphi_3$은 단사이다.

**3의 증명.** 앞의 네 항 $M_1, \dots, M_4$와 $N_1, \dots, N_4$는 완전열이고 $\varphi_1$이 전사, $\varphi_2$, $\varphi_4$가 단사이므로 (2)에 의해 $\varphi_3$은 단사이다. 뒤의 네 항 $M_2, \dots, M_5$와 $N_2, \dots, N_5$도 완전열이고 $\varphi_2$, $\varphi_4$가 전사, $\varphi_5$가 단사이므로 (1)에 의해 $\varphi_3$은 전사이다. 따라서 $\varphi_3$은 동형사상이다.

**4의 증명.** 영가군 사이의 함수는 하나뿐이고 동형사상이다. 영가군에서 나가는 준동형과 영가군으로 가는 함수는 하나씩뿐이므로(가군의 완전열과 짧은 완전열의 (1)), 짧은 완전열의 한쪽이나 양쪽에 영가군을 놓고 그 사이의 세로 준동형을 더해도 가환 등식이 성립한다.

(i) $0 \to M' \to M \to M''$과 $0 \to N' \to N \to N''$에 (2)를 쓴다. 첫째 세로 준동형은 영가군 사이의 것이어서 전사이고, 둘째 $\varphi'$과 넷째 $\varphi''$이 단사이므로 셋째 $\varphi$는 단사이다.

(ii) $M' \to M \to M'' \to 0$과 $N' \to N \to N'' \to 0$에 (1)을 쓴다. 첫째 $\varphi'$과 셋째 $\varphi''$이 전사이고 넷째는 영가군 사이의 것이어서 단사이므로, 둘째 $\varphi$는 전사이다.

(iii) $\varphi'$과 $\varphi''$이 동형사상이면 (i)과 (ii)에 의해 $\varphi$도 그렇다. $\varphi'$과 $\varphi$가 동형사상이면
$$
M' \to M \to M'' \to 0 \to 0
$$
과 $N$에 대한 같은 꼴의 열에 (3)을 쓴다. $M''$에서 완전한 것은 $g$가 전사이기 때문이고, 넷째 자리에서 완전한 것은 영가군이기 때문이다. 세로 준동형은 차례로 $\varphi'$, $\varphi$, $\varphi''$과 영가군 사이의 둘이므로 셋째 $\varphi''$은 동형사상이다. $\varphi$와 $\varphi''$이 동형사상이면
$$
0 \to 0 \to M' \to M \to M''
$$
과 $N$에 대한 같은 꼴의 열에 (3)을 쓴다. $M'$에서 완전한 것은 $f$가 단사이기 때문이다. 처음 둘은 영가군 사이의 것, 넷째와 다섯째는 $\varphi$와 $\varphi''$이므로 셋째 $\varphi'$은 동형사상이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$의 준동형을 두 조각으로 나눠 판정하기]
$R = \mathbb{Z}$이고 $\varphi : \mathbb{Z}^2 \to \mathbb{Z}^2$가 $\varphi(x, y) = (x + 5y, -y)$라 합시다. [[direct-sum-of-modules|가군의 유한 직합]]의 포함 $\iota_1(x) = (x, 0)$과 사영 $\operatorname{pr}_2(x, y) = y$는 짧은 완전열 $0 \to \mathbb{Z} \xrightarrow{\iota_1} \mathbb{Z}^2 \xrightarrow{\operatorname{pr}_2} \mathbb{Z} \to 0$을 줍니다. 두 행을 모두 이것으로 두면 $\varphi(\iota_1(x)) = (x, 0) = \iota_1(x)$이고 $\operatorname{pr}_2(\varphi(x, y)) = -y$이므로, $\varphi'$은 항등함수, $\varphi''$은 $-1$을 곱하는 사상입니다. 둘 다 동형사상이므로 (4)의 (iii)에 의해 $\varphi$도 동형사상입니다. 직접 확인하면 $\varphi(\varphi(x, y)) = (x + 5y - 5y, y) = (x, y)$여서 $\varphi$는 자기 자신의 역함수입니다.
:::

:::counterexample[양 끝만 동형이고 가운데 준동형이 없는 두 짧은 완전열]
$\mathbb{Z}$-가군의 두 짧은 완전열
$$
\begin{gathered}
0 \to \mathbb{Z}_2 \xrightarrow{f} \mathbb{Z}_4 \xrightarrow{g} \mathbb{Z}_2 \to 0, \\
0 \to \mathbb{Z}_2 \xrightarrow{\iota_1} \mathbb{Z}_2 \oplus \mathbb{Z}_2 \xrightarrow{\operatorname{pr}_2} \mathbb{Z}_2 \to 0
\end{gathered}
$$
을 봅시다. 여기서 $f([a]_2) = [2a]_4$, $g([a]_4) = [a]_2$입니다([[module-homomorphism-examples|가군 준동형의 예]]의 (4)). $f$는 단사, $g$는 전사이고 $\operatorname{Ran} f = \{[0]_4, [2]_4\} = \operatorname{Ker} g$입니다. 양 끝의 가군은 같지만 가운데는 동형이 아닙니다. $\mathbb{Z}_2 \oplus \mathbb{Z}_2$에서는 모든 원소의 두 배가 영원인데 $\mathbb{Z}_4$에서는 $2 \cdot [1]_4 = [2]_4$가 영원이 아니기 때문입니다.

(4)와 어긋나지 않습니다. (4)에 의해, 양 끝에서 동형사상이고 가환 등식을 만족하는 $\varphi : \mathbb{Z}_4 \to \mathbb{Z}_2 \oplus \mathbb{Z}_2$는 없습니다.
:::

:::counterexample[$\varphi_1$이 전사가 아닌 네 항의 그림]
$R = \mathbb{Z}$이고 두 행이
$$
\begin{gathered}
0 \to \mathbb{Z} \xrightarrow{f_2} \mathbb{Z} \to 0, \\
\mathbb{Z} \xrightarrow{g_1} \mathbb{Z} \to 0 \to 0
\end{gathered}
$$
이라 합시다. $f_2$와 $g_1$은 항등함수입니다. 두 행은 완전합니다. $\varphi_2$를 항등함수로 두고 $\varphi_1 : 0 \to \mathbb{Z}$, $\varphi_3 : \mathbb{Z} \to 0$, $\varphi_4 : 0 \to 0$을 하나뿐인 준동형으로 두면 가환 등식 셋은 모두 영가군에서 나가거나 영가군으로 가는 준동형 사이의 것이어서 성립합니다. $\varphi_2$와 $\varphi_4$는 단사이지만 $\varphi_3$은 단사가 아닙니다. (2)의 가정 가운데 $\varphi_1$이 전사라는 것만 빠졌습니다.
:::

## 확인 질문

:::check[(3)에서 $M_1$과 $M_5$가 영가군이면 $\varphi_1$과 $\varphi_5$에 대한 가정은 무엇이 되는가?]
$\varphi_5 : M_5 \to N_5$는 영가군에서 나가므로 늘 단사입니다. $\varphi_1 : M_1 \to N_1$이 전사라는 것은 $N_1$도 영가군이라는 뜻입니다. $N_1$과 $N_5$까지 영가군이면 두 가정이 모두 저절로 성립하고, (3)은 $\varphi'$과 $\varphi''$이 동형사상일 때의 (4)의 (iii)이 됩니다.
:::

:::check[(4)에서 $\varphi$가 동형사상이면 $\varphi'$과 $\varphi''$도 동형사상인가?]
아닙니다. $R = \mathbb{Z}$이고 위의 행이 $0 \to 0 \to \mathbb{Z} \to \mathbb{Z} \to 0$, 아래의 행이 $0 \to \mathbb{Z} \to \mathbb{Z} \to 0 \to 0$이며 가운데의 두 $\mathbb{Z}$ 사이 화살표가 모두 항등함수라 합시다. $\varphi$를 항등함수로 두면 $\varphi' : 0 \to \mathbb{Z}$와 $\varphi'' : \mathbb{Z} \to 0$에 대해 가환 등식이 성립하지만 둘 다 동형사상이 아닙니다. $\varphi'$은 단사이고 $\varphi''$은 전사입니다.
:::
