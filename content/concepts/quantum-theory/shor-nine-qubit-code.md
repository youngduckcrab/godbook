---
title: 쇼어의 아홉 큐비트 부호
title_en: Shor's Nine-Qubit Code
aliases: [Shor code, nine-qubit code, 9-qubit Shor code, 쇼어 부호, 아홉 큐비트 부호, concatenated repetition code]
kind: theorem
field: quantum-theory
msc: ["81P73", "94B60"]
level: undergrad
summary: "세 큐비트 부호 둘을 겹쳐 만든 아홉 큐비트의 부호가 큐비트 하나에 생긴 모든 오류를 정정한다는 것을 복구를 적어 증명한다. 부호로의 직교사영 사이에 파울리군의 원소를 끼운 값을 구하고, 거리가 정확히 3 이라는 것을 무게가 3 인 원소를 들어 보인다."
requires: [three-qubit-repetition-code, quantum-code-and-recovery, knill-laflamme-condition, pauli-group, pauli-and-hadamard-operators, joint-register, quantum-register, rank-one-operators, unitary-map, dimension-over-a-field, span-and-independence-over-a-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 13, 13.2절 The 9-qubit Shor code, pp.385–396; 13.3절 Discretization of errors, pp.396–400"
    checked: original
    note: "출처는 두 세 큐비트 부호를 이어 부호를 만들고, 비트 뒤집기와 위상 뒤집기를 따로 고치는 회로를 그림으로 설명한다. 이 항목은 두 가지를 한꺼번에 재는 사영 측정 하나로 복구를 적고, 서로 다른 오류가 옮긴 부분공간이 수직임을 계산으로 보인다. 한 토막 안의 위상 뒤집기가 서로 같은 일을 한다는 것은 p.390, 가운데 토막의 한 큐비트에 두 오류가 함께 생긴 경우는 p.392 에 있고 예시 '다섯째 큐비트의 Y'가 같은 발상이다. p.393 은 여러 자리에 생겨도 고쳐지는 오류를 말한다. 반례 '거리가 3이어도 두 자리의 오류가 고쳐지는 경우'가 그런 경우이다. 한 큐비트의 임의의 오류((4))는 pp.396–400 에 있다."
  - ref: gottesman-quantum-error-correction
    loc: "1–2.1절, pp.2–4; 2.2–2.3절, pp.7–9"
    checked: original
    note: "출처는 토막 안의 다수결과 세 토막 앞의 $1$, $-1$의 다수결로 정정을 설명한다. p.2 의 식 (9), (10)의 두 부호어에는 정규화 상수가 없다. 출처는 같은 쪽에서 정규화를 흔히 생략한다고 밝힌다. 거리가 $3$이라는 것((5))은 p.7 에 있다. p.9 는 $Z_1Z_2$가 부호를 그대로 둔다는 것을 적고, 확인 질문 '$\\mathsf{Z}_1\\mathsf{Z}_2$가 쓰이면 어떤 결과가 나오고 무엇이 남을까요?'가 이것을 묻는다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/error-correction/NineQubitCode.v:1106 (shor_arbitrary_correct)"
    checked: original
    note: "출처의 형식 증명은 큐비트 하나에 임의의 유니터리 사상이 쓰인 뒤 풀면 처음의 큐비트가 돌아온다는 것이다. (4)에 해당한다."
  - ref: de-wolf-quantum-computing
    loc: "21.4절 Quantum error-correcting codes, pp.185–187; 21장 연습문제 2, 3, p.189"
    checked: original
    note: "아홉 큐비트 부호의 두 부호어와, 비트 뒤집기와 위상 뒤집기의 증후를 재어 고치는 과정이 있다. 연습문제 2 의 (b)는 첫째 큐비트에 아다마르 게이트가 오류로 쓰인 경우를 고치는 과정을 묻고((4)의 한 경우), 연습문제 3 은 부호로 옮기는 회로를 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{Z}_2^9$, $e_x$, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], $\operatorname{proj}$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $\mathsf{X}$, $\mathsf{Z}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathcal{P}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$, 무게는 [[pauli-group|파울리군]]의 것이다. 양자 부호, 복구, 정정한다, $t$개 이하의 오류를 정정한다는 말은 [[quantum-code-and-recovery|양자 부호와 오류의 이산화]], 거리 $d(C)$와 $PTP \in \mathbb{C}P$는 [[knill-laflamme-condition|양자 오류 정정 조건]]의 것이다. $u_+$, $u_-$와 부호 $C'$은 [[three-qubit-repetition-code|세 큐비트 부호]]의 것이고, 유니터리 사상은 [[unitary-map|유니터리 사상]], 생성은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

아홉 큐비트의 자리를 세 **토막** $\{1, 2, 3\}$, $\{4, 5, 6\}$, $\{7, 8, 9\}$로 나누고, $a \in \mathbb{Z}_2^9$의 $m$번째 토막의 성분을 차례로 적은 것을 $a^{(m)} \in \mathbb{Z}_2^3$이라 한다($m \in \{1, 2, 3\}$). $(\mathbb{Z}_2^3)^3$과 $\mathbb{Z}_2^9$은 같게 본다. $s \in \mathbb{Z}_2$에 대하여
$$
\begin{aligned}
g_s &= \tfrac{1}{\sqrt{2}}\bigl(e_{000} + (-1)^s e_{111}\bigr), \\
w_s &= g_s \otimes g_s \otimes g_s
\end{aligned}
$$
으로 두고, 아홉 큐비트의 양자 부호 $C = \operatorname{span}_{\mathbb{C}}(w_0, w_1)$을 **쇼어의 아홉 큐비트 부호**(Shor's nine-qubit code)라 한다. $P = \operatorname{proj}_C$이다. $j \in \{1, \dots, 9\}$일 때 $\mathsf{X}_j$, $\mathsf{Z}_j$는 $j$번째 자리에 놓은 $\mathsf{X}$, $\mathsf{Z}$이고 $\mathsf{X}_0 = \mathsf{Z}_0 = \mathsf{I}$이다. $b \in \mathbb{Z}_2^9$일 때 $h_m(b) \in \mathbb{Z}_2$는 $b^{(m)}$의 세 성분의 합이다. 다음이 성립한다.

1. (두 부호를 겹친 것) $w_0$, $w_1$은 정규직교 족이고 $C$는 $2$차원이다. $T$가 $Te_s = e_{sss}$($s \in \mathbb{Z}_2$)인 큐비트에서 세 큐비트로의 유니터리 사상이면, 모든 $\alpha, \beta \in \mathbb{C}$에서
   $$
   \begin{aligned}
   \alpha w_0 + \beta w_1 &= (T \otimes T \otimes T)\,y, \\
   y &= \alpha\,u_+ \otimes u_+ \otimes u_+ \\
   &\quad + \beta\,u_- \otimes u_- \otimes u_-
   \end{aligned}
   $$
   이다. 곧 $C$는 세 큐비트 부호 $C'$의 큐비트를 저마다 다시 세 큐비트로 옮긴 것이다.
2. ($PEP$의 값) $a, b \in \mathbb{Z}_2^9$이고 $E = \mathsf{X}^a\mathsf{Z}^b$라 하자.
   - (i) $a^{(m)} \notin \{000, 111\}$인 $m$이 있으면 $PEP = o$이다.
   - (ii) $s_1, s_2, s_3 \in \mathbb{Z}_2$이면 $\mathsf{Z}^b(g_{s_1} \otimes g_{s_2} \otimes g_{s_3}) = g_{s_1 + h_1(b)} \otimes g_{s_2 + h_2(b)} \otimes g_{s_3 + h_3(b)}$이다.
   - (iii) $a = 0$이라 하자. $h_1(b) = h_2(b) = h_3(b) = 0$이면 모든 $v \in C$에서 $Ev = v$이다. $h_1(b) = h_2(b) = h_3(b) = 1$이면 $Ew_0 = w_1$, $Ew_1 = w_0$이다. 그 밖에는 $PEP = o$이다.
3. (복구) $c_0 = 0$, $c_1 = 1$, $c_2 = 4$, $c_3 = 7$로 두고, $j \in \{0, \dots, 9\}$, $m \in \{0, 1, 2, 3\}$에 대하여 $F_{j,m} = \mathsf{X}_j\mathsf{Z}_{c_m}$, $P_{j,m}$을 $\{F_{j,m}v : v \in C\}$로의 직교사영이라 하자.
   - (i) $(j, m) \ne (j', m')$이면 $P_{j,m}P_{j',m'} = o$이다. 따라서 $P_\infty = \mathsf{I} - \sum_{j=0}^{9} \sum_{m=0}^{3} P_{j,m}$은 직교사영이고, $40$개의 $F_{j,m}^*P_{j,m}$과 $P_\infty$로 된 족은 복구이다.
   - (ii) 이 복구는 $j, k \in \{0, \dots, 9\}$인 $\mathsf{X}_j\mathsf{Z}_k$를 $C$에서 모두 정정한다. $v \in C$가 단위벡터이면 $\mathsf{X}_j\mathsf{Z}_kv$를 잴 때 확률 $1$로 결과가 $(j, m)$이고 측정 뒤 상태벡터는 $v$이다. 여기서 $m$은 $k$가 든 토막의 번호이고, $k = 0$이면 $m = 0$이다.
4. (한 큐비트의 모든 오류) (3)의 복구는 $j \in \{1, \dots, 9\}$마다 $j$번째 자리에만 작용하는 작용소를 $C$에서 모두 정정한다. 곧 $C$는 $1$개 이하의 오류를 정정한다.
5. (거리) $d(C) = 3$이다. 무게가 $1$이나 $2$인 $E \in \mathcal{P}_9$에서는 $PEP \in \mathbb{C}P$이고, 무게가 $3$인 $\mathsf{Z}_1\mathsf{Z}_4\mathsf{Z}_7$은 $w_0$과 $w_1$을 맞바꾸므로 $P\,\mathsf{Z}_1\mathsf{Z}_4\mathsf{Z}_7\,P \notin \mathbb{C}P$이다. 따라서 $C$는 $2$개 이하의 오류를 정정하지 못한다.
:::

:::english
$\mathbb{Z}_2^9$, $e_x$, $\mathsf{I}$, $\otimes$, $\operatorname{proj}$, $\mathsf{X}$, $\mathsf{Z}$, $\mathcal{P}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$, weights, quantum codes, recoveries, the words corrects and corrects at most $t$ errors, the distance $d(C)$, $PTP \in \mathbb{C}P$, $u_+$, $u_-$, the code $C'$, unitary maps, spans and dimensions are as in their entries.

Divide the nine positions into three **blocks** $\{1, 2, 3\}$, $\{4, 5, 6\}$, $\{7, 8, 9\}$, and for $a \in \mathbb{Z}_2^9$ let $a^{(m)} \in \mathbb{Z}_2^3$ be its entries in the $m$-th block. We identify $(\mathbb{Z}_2^3)^3$ with $\mathbb{Z}_2^9$. For $s \in \mathbb{Z}_2$ put $g_s = \tfrac{1}{\sqrt{2}}(e_{000} + (-1)^s e_{111})$ and $w_s = g_s \otimes g_s \otimes g_s$. The quantum code $C = \operatorname{span}_{\mathbb{C}}(w_0, w_1)$ on nine qubits is **Shor's nine-qubit code**, and $P = \operatorname{proj}_C$. For $j \in \{1, \dots, 9\}$, $\mathsf{X}_j$ and $\mathsf{Z}_j$ are $\mathsf{X}$ and $\mathsf{Z}$ placed at position $j$, and $\mathsf{X}_0 = \mathsf{Z}_0 = \mathsf{I}$. For $b \in \mathbb{Z}_2^9$, $h_m(b) \in \mathbb{Z}_2$ is the sum of the three entries of $b^{(m)}$. The following hold.

1. (Two codes combined) $w_0$, $w_1$ are orthonormal and $C$ is two-dimensional. If $T$ is the unitary map from one qubit to three qubits with $Te_s = e_{sss}$, then $\alpha w_0 + \beta w_1 = (T \otimes T \otimes T)(\alpha\,u_+ \otimes u_+ \otimes u_+ + \beta\,u_- \otimes u_- \otimes u_-)$ for all $\alpha, \beta \in \mathbb{C}$. That is, $C$ is obtained from the three-qubit code $C'$ by sending each qubit again to three qubits.
2. (Values of $PEP$) Let $a, b \in \mathbb{Z}_2^9$ and $E = \mathsf{X}^a\mathsf{Z}^b$.
   - (i) If $a^{(m)} \notin \{000, 111\}$ for some $m$, then $PEP = o$.
   - (ii) $\mathsf{Z}^b(g_{s_1} \otimes g_{s_2} \otimes g_{s_3}) = g_{s_1 + h_1(b)} \otimes g_{s_2 + h_2(b)} \otimes g_{s_3 + h_3(b)}$ for $s_1, s_2, s_3 \in \mathbb{Z}_2$.
   - (iii) Let $a = 0$. If $h_1(b) = h_2(b) = h_3(b) = 0$, then $Ev = v$ for all $v \in C$. If $h_1(b) = h_2(b) = h_3(b) = 1$, then $Ew_0 = w_1$ and $Ew_1 = w_0$. Otherwise $PEP = o$.
3. (A recovery) Put $c_0 = 0$, $c_1 = 1$, $c_2 = 4$, $c_3 = 7$, and for $j \in \{0, \dots, 9\}$, $m \in \{0, 1, 2, 3\}$ let $F_{j,m} = \mathsf{X}_j\mathsf{Z}_{c_m}$ and let $P_{j,m}$ be the orthogonal projection onto $\{F_{j,m}v : v \in C\}$.
   - (i) If $(j, m) \ne (j', m')$, then $P_{j,m}P_{j',m'} = o$. Hence $P_\infty = \mathsf{I} - \sum_{j=0}^{9} \sum_{m=0}^{3} P_{j,m}$ is an orthogonal projection, and the family of the $40$ operators $F_{j,m}^*P_{j,m}$ together with $P_\infty$ is a recovery.
   - (ii) This recovery corrects on $C$ all $\mathsf{X}_j\mathsf{Z}_k$ with $j, k \in \{0, \dots, 9\}$. For a unit vector $v \in C$, measuring $\mathsf{X}_j\mathsf{Z}_kv$ gives the outcome $(j, m)$ with probability $1$, and the post-measurement state vector is $v$. Here $m$ is the number of the block containing $k$, and $m = 0$ if $k = 0$.
4. (All errors on one qubit) For each $j \in \{1, \dots, 9\}$, the recovery in (3) corrects on $C$ all operators acting only on position $j$. That is, $C$ corrects at most $1$ error.
5. (Distance) $d(C) = 3$. For $E \in \mathcal{P}_9$ of weight $1$ or $2$ we have $PEP \in \mathbb{C}P$, and $\mathsf{Z}_1\mathsf{Z}_4\mathsf{Z}_7$, of weight $3$, exchanges $w_0$ and $w_1$, so $P\,\mathsf{Z}_1\mathsf{Z}_4\mathsf{Z}_7\,P \notin \mathbb{C}P$. Hence $C$ does not correct at most $2$ errors.
:::

## 직관

세 큐비트 부호는 $\mathsf{X}$ 하나를 고치거나 $\mathsf{Z}$ 하나를 고치지만 둘 다 하지는 못합니다. 그래서 둘을 겹칩니다. 먼저 $\mathsf{Z}$를 고치는 부호로 큐비트 하나를 셋으로 옮기고, 그 셋을 저마다 $\mathsf{X}$를 고치는 부호로 다시 셋씩 옮깁니다.

안쪽에서는 토막마다 다수결로 뒤집힌 자리를 찾습니다. 바깥쪽에서는 세 토막의 $e_{111}$ 앞에 붙은 $1$이나 $-1$을 견줍니다. $\mathsf{Z}$가 토막 안의 어느 자리에 쓰이든 하는 일은 그 수에 $-1$을 곱하는 것뿐입니다. 그래서 $\mathsf{Z}_1$과 $\mathsf{Z}_2$를 구별할 수 없고, 구별할 필요도 없습니다. 그 토막의 수만 되돌리면 됩니다.

세 토막의 수를 한꺼번에 바꾸면 $w_0$이 $w_1$로 바뀝니다. 이것은 부호 안의 다른 벡터이므로 고칠 수 없습니다. 이 일에 자리 셋이 필요하다는 것이 거리 $3$의 뜻입니다.

## 증명

:::idea
$\mathsf{X}^a$은 토막의 $\{000, 111\}$을 다른 쌍으로 옮기는지로, $\mathsf{Z}^b$는 토막마다 성분의 합으로 하는 일이 정해진다. 여기서 $F_{j,m}$이 옮긴 $40$개의 부분공간이 서로 수직이라는 것이 나오고, 어느 부분공간에 있는지 재고 되돌리면 된다.
:::

:::hint
$PG^*FP = o$이면 $\{Fv : v \in C\}$와 $\{Gv : v \in C\}$는 수직이다.
:::

:::hint
$\mathsf{X}_j\mathsf{Z}_k$는 $C$의 벡터에 $\mathsf{X}_j\mathsf{Z}_{c_m}$과 똑같이 작용한다.
:::

:::proof
이 증명에서 파울리군을 **G**, 양자 부호와 오류의 이산화를 **K**로 줄여 쓴다.

**(1)** $g_0$, $g_1$은 정규직교 족이므로 합친 레지스터와 텐서곱의 (7)의 (iii)에 의해 $\langle w_s, w_{s'} \rangle = \langle g_s, g_{s'} \rangle^3$은 $s = s'$이면 $1$, 아니면 $0$이다. $Tu_+ = g_0$, $Tu_- = g_1$이므로 식은 같은 항목의 (7)의 (ii)에서 나온다. $(e_{sss})_{s \in \mathbb{Z}_2}$가 정규직교 족이므로 $T$는 유니터리 사상이다.

**(2)** (i) $w_s$는 모든 토막이 $000$이거나 $111$인 $x$의 $e_x$들의 일차결합이다. G 의 (1)에 의해 $Ew_s$는 그런 $x$에 대한 $e_{x + a}$들의 일차결합이고, $m$번째 토막 $x^{(m)} + a^{(m)}$은 $\{000, 111\}$에 없다. 따라서 $Ew_s$는 $w_0$, $w_1$과 수직이고 $PEP = o$이다.

(ii) $\mathsf{Z}^{b^{(m)}}e_{000} = e_{000}$이고 $\mathsf{Z}^{b^{(m)}}e_{111} = (-1)^{h_m(b)}e_{111}$이므로 $\mathsf{Z}^{b^{(m)}}g_s = g_{s + h_m(b)}$이다. 텐서곱을 잡는다.

(iii) 앞의 두 경우는 (ii)이다. 그 밖의 경우 $h_m(b) \ne h_{m'}(b)$인 $m$, $m'$이 있으므로, $Ew_s$의 $m$번째와 $m'$번째 인자는 $g_0$과 $g_1$이 하나씩이다. $w_{s'}$은 세 인자가 모두 같으므로 $\langle Ew_s, w_{s'} \rangle = 0$이다.

**(3)** (i) $(j, m) \ne (j', m')$이라 하자. G 의 (2)의 (i)에 의해 $F_{j',m'}^*F_{j,m}$은 $E = \mathsf{X}^a\mathsf{Z}^b$에 $1$이나 $-1$을 곱한 것이고, $a$는 $j$번째와 $j'$번째 자리의 원소를, $b$는 $c_m$번째와 $c_{m'}$번째 자리의 원소를 더한 것이다($0$번째는 $0$). $j \ne j'$이면 $a$는 $1$인 성분이 하나나 둘이므로 $a^{(l)} \notin \{000, 111\}$인 $l$이 있다. $j = j'$이면 $a = 0$이고 $m \ne m'$이므로 $h_1(b)$, $h_2(b)$, $h_3(b)$ 가운데 $1$인 것은 하나나 둘이다. 어느 경우에나 (2)에 의해 $PEP = o$이고, $v, v' \in C$이면 $\langle F_{j,m}v, F_{j',m'}v' \rangle = \langle F_{j',m'}^*F_{j,m}v, v' \rangle = 0$이다. 두 부분공간이 수직이므로 $P_{j,m}P_{j',m'} = o$이다. 따라서 $40$개의 합은 자기수반이고 제곱이 자신과 같으며, $P_\infty$도 그렇다. $P_{j,m}$들과 $P_\infty$는 사영 측정이고 $F_{j,m}^*$와 $\mathsf{I}$는 유니터리 사상이므로 K 의 (5)의 (ii)에 의해 복구이다.

(ii) $v \in C$라 하자. $k$가 $m$번째 토막에 있으면 (2)의 (ii)에 의해 $\mathsf{Z}_kv = \mathsf{Z}_{c_m}v$이고, $k = 0$이어도 $m = 0$으로 같다. 따라서 $\mathsf{X}_j\mathsf{Z}_kv = F_{j,m}v$이고, $P_{j,m}F_{j,m}v = F_{j,m}v$, $F_{j,m}^*F_{j,m}v = v$이다. K 의 (5)의 (ii)를 쓴다.

**(4)** $j$번째 자리에 받침이 들어 있는 $\mathcal{P}_9$의 원소는 $\mathsf{I}$, $\mathsf{X}_j$, $\mathsf{Z}_j$, $\mathsf{X}_j\mathsf{Z}_j$의 상수배이고, (3)의 복구가 모두 정정한다. K 의 (2)의 (ii)와 (iii)을 쓴다.

**(5)** (4)와 양자 오류 정정 조건의 (4)의 (ii)에 의해 $2 < d(C)$이고, 무게가 $2$ 이하인 $E$에서는 $PEP \in \mathbb{C}P$이다. $\mathsf{Z}_1\mathsf{Z}_4\mathsf{Z}_7$은 (2)의 (iii)에 의해 $w_0$을 $w_1$로, $w_1$을 $w_0$으로 보내므로 $P\,\mathsf{Z}_1\mathsf{Z}_4\mathsf{Z}_7\,Pw_0 = w_1$은 $Pw_0 = w_0$의 상수배가 아니다. 그러므로 $d(C) = 3$이고, $2 \cdot 2 < 3$이 아니므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[다섯째 큐비트의 Y]
$v = \alpha w_0 + \beta w_1$의 다섯째 큐비트에 $\mathsf{Y} = i\,\mathsf{X}\mathsf{Z}$가 쓰였다고 합시다. $\mathsf{Z}_5$와 $\mathsf{Z}_4$는 둘째 토막에 있으므로 $C$ 위에서 같고, 결과는 확률 $1$로 $(5, 2)$입니다. $F_{5,2}^* = \mathsf{Z}_4\mathsf{X}_5$를 쓰면 $iv$가 남고, 이것은 $v$와 전역 위상만 다릅니다.
:::

:::example[스물여덟 개의 오류와 스물두 개의 부분공간]
$\mathsf{I}$와, 한 자리에 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$ 가운데 하나를 놓은 것은 모두 $28$개입니다. $C$ 위에서는 $\mathsf{Z}_j$ 아홉 개가 토막마다 하나씩 세 개로 줄어듭니다. $\mathsf{Y}$를 놓은 것은 자리마다 다릅니다. 그래서 $28$개가 $C$를 옮긴 부분공간은 $1 + 9 + 3 + 9 = 22$개이고 서로 수직입니다.
:::

:::counterexample[같은 토막에서 두 번 뒤집힌 경우]
$\mathsf{X}_1\mathsf{X}_2$가 쓰이면 (3)의 복구는 셋째 큐비트가 뒤집혔다고 읽고 $\mathsf{X}_3$을 씁니다. 남는 것은 $\mathsf{X}_1\mathsf{X}_2\mathsf{X}_3v$이고, $\mathsf{X}_1\mathsf{X}_2\mathsf{X}_3w_s = (-1)^sw_s$이므로 $\alpha w_0 - \beta w_1$입니다. 토막이 달라지면 사정이 또 다릅니다. $\mathsf{X}_1\mathsf{X}_4$가 옮긴 부분공간은 $40$개의 부분공간과 모두 수직이어서 결과가 $\infty$입니다.
:::

:::counterexample[거리가 3이어도 두 자리의 오류가 고쳐지는 경우]
$\mathsf{X}_1\mathsf{Z}_5$는 무게가 $2$이지만 (3)의 복구가 정정합니다. "$1$개 이하의 오류를 정정한다"는 말은 두 자리의 오류를 하나도 고치지 못한다는 뜻이 아닙니다. 두 자리의 오류를 모두 함께 고칠 수는 없다는 것이 (5)입니다.
:::

## 확인 질문

:::check[$\mathsf{Z}_1\mathsf{Z}_2$가 쓰이면 어떤 결과가 나오고 무엇이 남을까요?]
첫째 토막의 성분의 합이 $1 + 1 = 0$이므로 $C$의 벡터는 그대로입니다. 결과는 확률 $1$로 $(0, 0)$이고 아무 일도 없었던 것과 같습니다.
:::

:::check[$P_\infty$는 몇 차원의 부분공간으로의 사영일까요?]
$432$차원입니다. $F_{j,m}$은 유니터리 사상이므로 $40$개의 부분공간은 모두 $2$차원이고 서로 수직입니다. $2^9 - 80 = 432$입니다.
:::
