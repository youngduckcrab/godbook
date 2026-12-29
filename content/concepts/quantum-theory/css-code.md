---
title: CSS 부호와 스틴 부호
title_en: CSS Codes and the Steane Code
aliases: [CSS code, Calderbank–Shor–Steane code, Steane code, 스틴 부호, seven-qubit code, 일곱 큐비트 부호, CSS 부호]
kind: theorem
field: quantum-theory
msc: ["81P73", "94B05"]
level: undergrad
summary: "하나가 다른 하나에 들어 있는 두 이진 선형 부호로 안정자 부호를 만든다. 차원과 기저를 구하고, 거리를 두 선형 부호의 원소의 해밍 무게로 정확히 적으며, 최소 거리로 얻는 값은 하한뿐임을 예로 보인다. 길이 7 인 해밍 부호에서 나오는 스틴 부호의 거리가 3 임을 증명한다."
requires: [stabilizer-code, stabilizer-code-error-correction, pauli-group, knill-laflamme-condition, linear-code, dual-code, cosets-of-a-linear-code, hamming-weight, block-code-and-minimum-distance, minimum-distance-of-linear-code, standard-bilinear-form-on-fn, parameters-of-hamming-code, binary-hamming-code-examples, quantum-register, shor-nine-qubit-code, dimension-over-a-field, span-and-independence-over-a-field, quantum-code-and-recovery, subgroup]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 15, 15.1절 CSS codes, pp.434–445; Lesson 14, pp.418, 427–428"
    checked: original
    note: "출처는 생성원을 $\\mathsf{Z}$로만 된 것과 $\\mathsf{X}$로만 된 것으로 고를 수 있는 안정자 부호를 CSS 부호라 하고, 두 종류의 검사 문자열이 저마다 정하는 고전 부호 $C_Z$, $C_X$와 그 문자열이 생성하는 쌍대 부호 $D_Z$, $D_X$로 조건과 부호의 벡터를 적는다. 이 항목은 포함하는 두 선형 부호에서 출발한다. 출처의 $C_Z$가 $C_1$, $D_X$가 $C_2$이다. 아홉 큐비트 부호가 CSS 부호라는 것((5))은 p.440 에, 스틴 부호의 거리((6))는 pp.427–428 에 있다. 예시 '스틴 부호의 생성원과 기저'의 생성원은 pp.418, 440 에, 기저는 p.445 에 있다. 확인 질문 '$k_1 = k_2$인 CSS 부호는 무엇일까요?'의 $1$차원인 경우로 벨 상태벡터가 pp.439–440 에 나온다. $\\mathsf{X}$와 $\\mathsf{Z}$를 따로 고친다는 설명은 p.441 에 있고 확인 질문 '스틴 부호는 $\\mathsf{X}_1\\mathsf{Z}_2$를 정정할까요?'와 겹친다."
  - ref: gottesman-quantum-error-correction
    loc: "3.1절, pp.10–12"
    checked: original
    note: "출처는 $C_2^\\perp \\subseteq C_1$인 두 고전 부호로 적으므로, 이 항목의 $C_2$는 출처의 $C_2^\\perp$이다. 출처는 거리를 두 최소 거리 가운데 작은 것으로 적고, 실제로는 더 클 수 있다고 각주에 밝힌다(p.11). 이 항목은 거리의 정확한 식을 증명하고 하한을 따로 적는다. 스틴 부호는 pp.10–11 과 표 3 에 있다."
  - ref: de-wolf-quantum-computing
    loc: "21장 연습문제 5, p.190"
    checked: original
    note: "연습문제 5 가 스틴 부호이다. 0001111, 0110011, 1010101 이 생성하는 부호와, 그 원소의 비트를 모두 뒤집은 것으로 두 기저 벡터를 적고, 한 큐비트의 비트 뒤집기와 위상 뒤집기를 고칠 수 있음을 보이게 한다. 예시 '스틴 부호의 생성원과 기저', '스틴 부호에서 증후 읽기'와 (6)이 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이진 선형 부호와 그 차원은 [[linear-code|선형 부호]], 쌍대 부호 $C^{\perp}$는 [[dual-code|쌍대 부호]], $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]], 해밍 무게 $\operatorname{wt}(x)$는 [[hamming-weight|해밍 무게]], 최소 거리 $d_{\min}$은 [[block-code-and-minimum-distance|블록 부호와 최소 거리]], 잉여류 $x + C$는 [[cosets-of-a-linear-code|선형 부호의 잉여류]], $C_7$은 [[binary-hamming-code-examples|해밍 부호의 예]]의 것이다. $\mathcal{P}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$는 [[pauli-group|파울리군]], $C_S$와 안정자 부호는 [[stabilizer-code|안정자 부호]], $N(S)$, $\widehat{S}$, $[\![n, k, d]\!]$ 안정자 부호는 [[stabilizer-code-error-correction|안정자 부호의 거리와 증후]], 거리 $d(C)$는 [[knill-laflamme-condition|양자 오류 정정 조건]], $t$개 이하의 오류를 정정하는 양자 부호는 [[quantum-code-and-recovery|양자 부호와 오류의 이산화]]의 것이다. $e_x$는 [[quantum-register|레지스터와 상태공간]], 부분군은 [[subgroup|부분군]], 차원은 [[dimension-over-a-field|체 위의 차원]], 생성은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. 거리 $d$는 상태공간의 부분공간인 양자 부호의 것이고, 최소 거리 $d_{\min}$은 $\mathbb{Z}_2^n$의 부분집합인 블록 부호의 것이다. 둘은 다른 대상에 정한 다른 수이다.

$n$은 자연수이고 $C_1$, $C_2$는 길이 $n$인 이진 선형 부호로서 차원이 각각 $k_1$, $k_2$이다.
$$
\begin{aligned}
S(C_1, C_2) = \{\mathsf{X}^a\mathsf{Z}^b :{} & a \in C_2, \\
& b \in C_1^{\perp}\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (조건) $S(C_1, C_2)$가 $\mathcal{P}_n$의 부분군인 것은 정확히 $C_2 \subseteq C_1$일 때이다. 이때 $-\mathsf{I} \notin S(C_1, C_2)$이고 $|S(C_1, C_2)| = 2^{n - k_1 + k_2}$이다.

$C_2 \subseteq C_1$일 때 $S = S(C_1, C_2)$가 정하는 안정자 부호 $C_S$를 $C_1$과 $C_2$의 **CSS 부호**(Calderbank–Shor–Steane code)라 하고 $\operatorname{CSS}(C_1, C_2)$로 쓴다. 아래에서는 $C_2 \subseteq C_1$이고 $S = S(C_1, C_2)$이다.

2. (차원과 기저) $\operatorname{CSS}(C_1, C_2)$의 차원은 $2^{k_1 - k_2}$이다. $C_1$에 포함되는 $C_2$의 잉여류는 $2^{k_1 - k_2}$개이고, 그런 잉여류 $D$마다
   $$
   f_D = \frac{1}{\sqrt{|C_2|}}\sum_{y \in D} e_y
   $$
   로 두면 $f_D$들은 $\operatorname{CSS}(C_1, C_2)$의 정규직교 기저 족이다.
3. (교환하는 원소) $c \in \{1, i, -1, -i\}$이고 $u, v \in \mathbb{Z}_2^n$이라 하자. $c\,\mathsf{X}^u\mathsf{Z}^v \in N(S)$인 것은 정확히 $u \in C_1$이고 $v \in C_2^{\perp}$일 때이다. $c\,\mathsf{X}^u\mathsf{Z}^v \in \widehat{S}$인 것은 정확히 $u \in C_2$이고 $v \in C_1^{\perp}$일 때이다.
4. (거리) $k_1 > k_2$라 하자. $C_1 \setminus C_2$와 $C_2^{\perp} \setminus C_1^{\perp}$는 공집합이 아니고, $d(\operatorname{CSS}(C_1, C_2))$는
   $$
   (C_1 \setminus C_2) \cup (C_2^{\perp} \setminus C_1^{\perp})
   $$
   의 원소의 해밍 무게 가운데 가장 작은 것이다. 따라서
   $$
   \begin{aligned}
   &d(\operatorname{CSS}(C_1, C_2)) \\
   &\quad \ge \min\{d_{\min}(C_1), d_{\min}(C_2^{\perp})\}
   \end{aligned}
   $$
   이다. $k_1 = k_2$이면 $C_1 = C_2$이고 $\operatorname{CSS}(C_1, C_1)$은 $1$차원이며 거리를 정하지 않는다.
5. (하한이 거리보다 작은 예) 쇼어의 아홉 큐비트 부호는 $C_1 = \{x \in \mathbb{Z}_2^9 : x_1 = x_2 = x_3,\ x_4 = x_5 = x_6,\ x_7 = x_8 = x_9\}$, $C_2 = \operatorname{span}_{\mathbb{Z}_2}(111111000, 000111111)$의 CSS 부호이다. 이때 (4)의 오른쪽은 $2$이고 거리는 $3$이다.
6. (스틴 부호) $C_7^{\perp} \subseteq C_7$이다. $\operatorname{CSS}(C_7, C_7^{\perp})$는 $[\![7, 1, 3]\!]$ 안정자 부호이고, 따라서 $1$개 이하의 오류를 정정한다. 이것을 **스틴 부호**(Steane code)라 한다.
:::

:::english
Binary linear codes and their dimensions, the dual code $C^{\perp}$, $x \cdot y$, the Hamming weight $\operatorname{wt}(x)$, the minimum distance $d_{\min}$, cosets $x + C$, $C_7$, $\mathcal{P}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$, $C_S$ and stabilizer codes, $N(S)$, $\widehat{S}$, $[\![n, k, d]\!]$ stabilizer codes, the distance $d(C)$, quantum codes correcting at most $t$ errors, $e_x$, subgroups, dimensions and spans are as in their entries. The distance $d$ belongs to quantum codes, which are subspaces of state spaces, and the minimum distance $d_{\min}$ belongs to block codes, which are subsets of $\mathbb{Z}_2^n$. They are different numbers defined for different objects.

Let $n$ be a natural number and let $C_1$, $C_2$ be binary linear codes of length $n$ and dimensions $k_1$, $k_2$. Put $S(C_1, C_2) = \{\mathsf{X}^a\mathsf{Z}^b : a \in C_2,\ b \in C_1^{\perp}\}$. The following hold.

1. (The condition) $S(C_1, C_2)$ is a subgroup of $\mathcal{P}_n$ exactly when $C_2 \subseteq C_1$. In this case $-\mathsf{I} \notin S(C_1, C_2)$ and $|S(C_1, C_2)| = 2^{n - k_1 + k_2}$.

If $C_2 \subseteq C_1$, the stabilizer code $C_S$ defined by $S = S(C_1, C_2)$ is called the **CSS code** (Calderbank–Shor–Steane code) of $C_1$ and $C_2$ and written $\operatorname{CSS}(C_1, C_2)$. From now on $C_2 \subseteq C_1$ and $S = S(C_1, C_2)$.

2. (Dimension and basis) $\operatorname{CSS}(C_1, C_2)$ has dimension $2^{k_1 - k_2}$. There are $2^{k_1 - k_2}$ cosets of $C_2$ contained in $C_1$, and with $f_D = \frac{1}{\sqrt{|C_2|}}\sum_{y \in D} e_y$ for each such coset $D$, the $f_D$ form an orthonormal basis family of $\operatorname{CSS}(C_1, C_2)$.
3. (Commuting elements) Let $c \in \{1, i, -1, -i\}$ and $u, v \in \mathbb{Z}_2^n$. $c\,\mathsf{X}^u\mathsf{Z}^v \in N(S)$ exactly when $u \in C_1$ and $v \in C_2^{\perp}$. $c\,\mathsf{X}^u\mathsf{Z}^v \in \widehat{S}$ exactly when $u \in C_2$ and $v \in C_1^{\perp}$.
4. (Distance) Let $k_1 > k_2$. Then $C_1 \setminus C_2$ and $C_2^{\perp} \setminus C_1^{\perp}$ are nonempty, and $d(\operatorname{CSS}(C_1, C_2))$ is the smallest Hamming weight of an element of $(C_1 \setminus C_2) \cup (C_2^{\perp} \setminus C_1^{\perp})$. Hence $d(\operatorname{CSS}(C_1, C_2)) \ge \min\{d_{\min}(C_1), d_{\min}(C_2^{\perp})\}$. If $k_1 = k_2$, then $C_1 = C_2$, $\operatorname{CSS}(C_1, C_1)$ is one-dimensional, and no distance is defined.
5. (An example where the lower bound is smaller) Shor's nine-qubit code is the CSS code of $C_1 = \{x \in \mathbb{Z}_2^9 : x_1 = x_2 = x_3,\ x_4 = x_5 = x_6,\ x_7 = x_8 = x_9\}$ and $C_2 = \operatorname{span}_{\mathbb{Z}_2}(111111000, 000111111)$. Here the right-hand side in (4) is $2$ and the distance is $3$.
6. (The Steane code) $C_7^{\perp} \subseteq C_7$. $\operatorname{CSS}(C_7, C_7^{\perp})$ is a $[\![7, 1, 3]\!]$ stabilizer code, and hence corrects at most $1$ error. It is called the **Steane code**.
:::

## 직관

$\mathsf{Z}$로만 된 생성원은 비트열의 검사와 같습니다. $\mathsf{Z}^b$가 $e_x$를 고정하는 것은 $b \cdot x = 0$일 때이므로, 모든 $b \in C_1^{\perp}$가 고정하는 $e_x$는 $x \in C_1$인 것만 남습니다. $\mathsf{X}$로만 된 생성원은 $e_x$를 $e_{x + a}$로 옮기므로, 모든 $a \in C_2$가 고정하려면 같은 잉여류의 $e_x$들이 똑같은 계수로 들어가야 합니다. $f_D$가 그런 벡터입니다.

두 가지를 함께 쓰려면 $\mathsf{X}^a$과 $\mathsf{Z}^b$가 교환해야 합니다. 조건은 $a \in C_2$와 $b \in C_1^{\perp}$에서 늘 $a \cdot b = 0$이라는 것이고, 이것이 $C_2 \subseteq C_1$입니다. $C_1$은 $\mathsf{X}$로 된 오류를, $C_2^{\perp}$는 $\mathsf{Z}$로 된 오류를 맡습니다.

$C_1$의 원소라도 $C_2$에 들어 있으면 부호의 벡터를 바꾸지 않으므로 거리를 셀 때 빠집니다. 그래서 거리는 $d_{\min}(C_1)$과 $d_{\min}(C_2^{\perp})$ 가운데 작은 것보다 클 수 있습니다.

## 증명

:::idea
교환하는 조건을 $\mathbb{Z}_2^n$의 식 $u \cdot b + a \cdot v = 0$으로 옮기고, 쌍대를 두 번 잡으면 처음으로 돌아온다는 것을 쓴다. 거리는 $\mathsf{X}^u\mathsf{Z}^v$의 무게가 $u$와 $v$의 해밍 무게 이상이라는 데서 나온다.
:::

:::hint
$a = 0$인 경우와 $b = 0$인 경우를 따로 보면 (3)의 두 조건이 갈라진다.
:::

:::hint
스틴 부호에서 $C_7^{\perp}$의 원소 $x$는 $C_7$에 있으므로 $x \cdot x = 0$이고 해밍 무게가 짝수이다.
:::

:::proof
이 증명에서 파울리군을 **G**, 안정자 부호를 **A**, 안정자 부호의 거리와 증후를 **B**, 쌍대 부호를 **V**로 줄여 쓴다.

**(1)** $C_2 \subseteq C_1$이라 하자. $a, a' \in C_2$이고 $b, b' \in C_1^{\perp}$이면 $b \cdot a' = 0$이므로 G 의 (2)의 (i)에 의해 곱은 $\mathsf{X}^{a + a'}\mathsf{Z}^{b + b'}$이고 $S(C_1, C_2)$에 속한다. $a = a'$, $b = b'$이면 곱이 $\mathsf{I}$이므로 모든 원소는 자신의 역원이다. 거꾸로 $S(C_1, C_2)$가 부분군이고 $a \in C_2$, $b \in C_1^{\perp}$라 하자. $\mathsf{Z}^b\mathsf{X}^a = (-1)^{b \cdot a}\,\mathsf{X}^a\mathsf{Z}^b$가 $S(C_1, C_2)$에 속하고 G 의 (3)의 (i)에 의해 표현이 하나뿐이므로 $b \cdot a = 0$이다. 따라서 $a \in (C_1^{\perp})^{\perp}$이고, V 의 (4)에 의해 $a \in C_1$이다.

표현이 하나뿐이므로 $-\mathsf{I} = -\mathsf{X}^0\mathsf{Z}^0$은 $S(C_1, C_2)$에 없고, V 의 (3)에 의해 $|S(C_1, C_2)| = |C_2| \cdot |C_1^{\perp}| = 2^{k_2} \cdot 2^{n - k_1}$이다.

**(2)** A 의 (2)에 의해 차원은 $2^n / 2^{n - k_1 + k_2} = 2^{k_1 - k_2}$이다. $y \in C_1$이면 $y + C_2 \subseteq C_1$이므로 $C_1$은 $C_1$에 포함되는 $C_2$의 잉여류로 나뉘고, 선형 부호의 잉여류의 (3)에 의해 저마다 원소가 $2^{k_2}$개이므로 그 개수는 $2^{k_1 - k_2}$이다. $f_D$는 단위벡터이고, 서로 다른 잉여류는 서로소이므로 $f_D$들은 정규직교 족이다. $a \in C_2$이면 $\mathsf{X}^af_D$는 $y$를 $y + a$로 바꾼 합이므로 $f_D$이다. $b \in C_1^{\perp}$이고 $y \in D \subseteq C_1$이면 $\mathsf{Z}^be_y = (-1)^{b \cdot y}e_y = e_y$이므로 $\mathsf{Z}^bf_D = f_D$이다. 따라서 $f_D \in C_S$이고, 개수가 차원과 같으므로 기저이다.

**(3)** G 의 (2)의 (ii)에 의해 $c\,\mathsf{X}^u\mathsf{Z}^v \in N(S)$인 것은 정확히 모든 $a \in C_2$, $b \in C_1^{\perp}$에서 $u \cdot b + a \cdot v = 0$일 때이다. $a = 0$과 $b = 0$을 넣으면 이것은 $u \in (C_1^{\perp})^{\perp} = C_1$이고 $v \in C_2^{\perp}$라는 것과 같다. 둘째 문장은 $\widehat{S}$의 정의와 표현이 하나뿐이라는 데서 나온다.

**(4)** $k_1 > k_2$이면 $C_1 \ne C_2$이므로 $C_1 \setminus C_2$는 공집합이 아니다. V 의 (3)과 (5)에 의해 $C_1^{\perp} \subseteq C_2^{\perp}$이고 차원이 다르므로 $C_2^{\perp} \setminus C_1^{\perp}$도 그렇다. B 의 (3)에 의해 거리는 $N(S) \setminus \widehat{S}$의 원소의 가장 작은 무게이다. $c\,\mathsf{X}^u\mathsf{Z}^v$가 그 원소이면 (3)에 의해 $u \in C_1 \setminus C_2$이거나 $v \in C_2^{\perp} \setminus C_1^{\perp}$이고, 받침이 $u$나 $v$의 $1$인 자리를 모두 포함하므로 무게는 그 $u$나 $v$의 해밍 무게 이상이다. 거꾸로 $u \in C_1 \setminus C_2$이면 $\mathsf{X}^u$가, $v \in C_2^{\perp} \setminus C_1^{\perp}$이면 $\mathsf{Z}^v$가 $N(S) \setminus \widehat{S}$의 원소이고 무게는 G 의 (5)의 (i)에 의해 해밍 무게와 같다.

$0$은 $C_2$와 $C_1^{\perp}$에 속하므로 두 집합의 원소는 $C_1$이나 $C_2^{\perp}$의 $0$이 아닌 원소이다. $k_1 \ge 1$이고 $C_2^{\perp}$의 차원 $n - k_2$도 $1$ 이상이므로 두 최소 거리가 정해지고, [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (1)에서 부등식이 나온다. $k_1 = k_2$이고 $C_2 \subseteq C_1$이면 $|C_1| = |C_2|$이므로 $C_1 = C_2$이다.

**(5)** $C_2$의 원소는 토막마다 성분이 같으므로 $C_2 \subseteq C_1$이다. $k_1 = 3$, $k_2 = 2$이므로 $|S(C_1, C_2)| = 2^{9 - 3 + 2} = 2^8$이다. A 의 (6)의 (ii)의 여덟 생성원은 $S(C_1, C_2)$에 속하고, 이들의 곱은 $2^8$개이므로 $S(C_1, C_2)$ 전체이다. 따라서 CSS 부호는 쇼어의 아홉 큐비트 부호이고 거리는 [[shor-nine-qubit-code|쇼어의 아홉 큐비트 부호]]의 (5)에 의해 $3$이다. $C_1$의 $0$이 아닌 원소의 해밍 무게는 $3$, $6$, $9$이므로 $d_{\min}(C_1) = 3$이다. $110000000 \in C_2^{\perp}$이고, 해밍 무게가 $1$인 원소는 $C_2$의 두 생성원 가운데 적어도 하나와 $x \cdot y$의 값이 $1$이어서 $C_2^{\perp}$에 없으므로 $d_{\min}(C_2^{\perp}) = 2$이다.

**(6)** $q_1 = 1010101$, $q_2 = 0110011$, $q_3 = 0001111$이라 하자. 해밍 부호의 예의 (2)의 (i)에 의해 $x \in C_7$인 것은 정확히 $q_1 \cdot x = q_2 \cdot x = q_3 \cdot x = 0$일 때이다. 곧 V 의 (2)의 (i)에 의해 $C_7 = \operatorname{span}_{\mathbb{Z}_2}(q_1, q_2, q_3)^{\perp}$이고, V 의 (4)에 의해 $C_7^{\perp} = \operatorname{span}_{\mathbb{Z}_2}(q_1, q_2, q_3)$이다. 세 원소는 해밍 부호의 예의 표에 있는 $C_7$의 부호어이므로 $C_7^{\perp} \subseteq C_7$이다.

$C_1 = C_7$, $C_2 = C_7^{\perp}$로 둔다. $|C_7| = 16$이므로 $k_1 = 4$이고 $k_2 = 7 - 4 = 3$이다. 따라서 CSS 부호는 $2$차원이고 생성원의 개수는 $7 - 4 + 3 = 6$이다. $C_2^{\perp} = C_7$이므로 (4)의 두 집합은 모두 $C_7 \setminus C_7^{\perp}$이다. [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (4)에 의해 $C_7$의 $0$이 아닌 원소의 해밍 무게는 $3$ 이상이다. $c = 1110000$은 $C_7$의 부호어이고 $c \cdot c = 1$이므로 $c \notin C_7^{\perp}$이다. $\operatorname{wt}(c) = 3$이므로 거리는 $3$이고, B 의 (3)에 의해 $1$개 이하의 오류를 정정한다.
:::

## 예시와 반례

:::example[스틴 부호의 생성원과 기저]
생성원은 $\mathsf{Z}^{q_1}$, $\mathsf{Z}^{q_2}$, $\mathsf{Z}^{q_3}$, $\mathsf{X}^{q_1}$, $\mathsf{X}^{q_2}$, $\mathsf{X}^{q_3}$ 여섯입니다. $C_7^{\perp}$는 $0$과 해밍 무게가 $4$인 일곱 부호어이고, $C_7$ 안의 다른 잉여류는 여기에 $1111111$을 더한 것입니다. 그래서 $f_D$ 하나는 해밍 무게가 짝수인 여덟 부호어의 $e_y$를, 다른 하나는 홀수인 여덟 부호어의 $e_y$를 더해 $\sqrt{8}$로 나눈 것입니다.
:::

:::example[스틴 부호에서 증후 읽기]
$\mathsf{X}_5$는 $\mathsf{Z}^{q_1}$, $\mathsf{Z}^{q_3}$과 부호가 바뀌고 $\mathsf{Z}^{q_2}$, $\mathsf{X}^{q_l}$과는 교환합니다. $q_1$, $q_2$, $q_3$의 다섯째 성분이 $1$, $0$, $1$이기 때문입니다. 이것은 $5$를 이진수로 적은 것과 같아서 뒤집힌 자리를 바로 읽을 수 있습니다. $\mathsf{Z}_5$는 $\mathsf{X}^{q_l}$ 쪽에서 똑같이 읽힙니다.
:::

:::counterexample[포함하지 않는 두 부호]
$n = 1$, $C_1 = \{0\}$, $C_2 = \mathbb{Z}_2$이면 $C_1^{\perp} = \mathbb{Z}_2$이고 $S(C_1, C_2) = \{\mathsf{I}, \mathsf{X}, \mathsf{Z}, \mathsf{X}\mathsf{Z}\}$입니다. $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$가 없으므로 부분군이 아닙니다. $C_2 \subseteq C_1$의 방향을 바꾸면 안 됩니다.
:::

:::counterexample[한쪽만 좋은 두 부호]
$C_1 = \{000, 111\}$, $C_2 = \{000\}$이면 $C_1^{\perp}$는 해밍 무게가 짝수인 것 전체이고, CSS 부호는 $\operatorname{span}(e_{000}, e_{111})$입니다. $d_{\min}(C_1) = 3$이지만 $C_2^{\perp} \setminus C_1^{\perp}$에 $100$이 있으므로 거리는 $1$입니다. $\mathsf{X}$로 된 오류에는 강하고 $\mathsf{Z}$로 된 오류에는 약합니다.
:::

## 확인 질문

:::check[$k_1 = k_2$인 CSS 부호는 무엇일까요?]
$C_1 = C_2$이고 $C_1$에 포함되는 잉여류는 $C_1$ 하나이므로, 부호는 $f_{C_1} = |C_1|^{-1/2}\sum_{y \in C_1} e_y$가 생성하는 $1$차원 부분공간입니다. 예컨대 $C_1 = C_2 = \{00, 11\}$이면 $\beta_{00}$이 생성합니다.
:::

:::check[스틴 부호는 $\mathsf{X}_1\mathsf{Z}_2$를 정정할까요?]
증후로 고치면 정정됩니다. $\mathsf{X}$와 $\mathsf{Z}$의 자리는 서로 다른 생성원에서 따로 읽히므로, 증후마다 $\mathsf{X}_j\mathsf{Z}_k$ 꼴의 원소를 골라 두면 됩니다. 그래도 거리는 $3$이므로 무게가 $2$인 원소를 모두 함께 정정할 수는 없습니다.
:::
